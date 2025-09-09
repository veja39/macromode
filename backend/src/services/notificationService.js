// src/services/notificationService.js
const nodeCron = require("node-cron");
const Notification = require("../models/Notification");
const User = require("../models/User");
const nodemailer = require("nodemailer");

/**
 * Build transporter config supporting both SMTP_* and EMAIL_* env names.
 * If no credentials are configured, transporter is still created but sendEmail will skip in dev-mode.
 */
const smtpHost = process.env.SMTP_HOST || process.env.EMAIL_HOST;
const smtpPort = Number(process.env.SMTP_PORT || process.env.EMAIL_PORT) || 587;
const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
const smtpFrom =
  process.env.SMTP_FROM ||
  process.env.EMAIL_FROM ||
  (smtpUser ? smtpUser : undefined);

const transportConfig = {
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465, // true for 465, false for other ports
};

// Attach auth only if provided
if (smtpUser && smtpPass) {
  transportConfig.auth = {
    user: smtpUser,
    pass: smtpPass,
  };
}

const transporter = nodemailer.createTransport(transportConfig);

/**
 * sendEmail - wrapper to send email.
 * In dev mode (no SMTP/EMAIL user configured) this will log and skip sending.
 */
const sendEmail = async ({ to, subject, text, from }) => {
  // If no auth user configured and no from configured, skip sending (dev mode).
  if (
    !smtpUser &&
    !process.env.SMTP_FROM &&
    !process.env.EMAIL_FROM &&
    !process.env.EMAIL_USER
  ) {
    console.log(
      "[notificationService] No SMTP/EMAIL credentials configured — skipping email send (dev mode)."
    );
    console.log(
      `[notificationService] would send -> to: ${to}, subject: ${subject}, text: ${text}`
    );
    return;
  }

  const mailOptions = {
    from: from || smtpFrom || smtpUser,
    to,
    subject,
    text,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(
      `[notificationService] Email sent to ${to} (subject: ${subject})`
    );
  } catch (err) {
    // Log but don't crash the whole app
    console.error(
      "[notificationService] Error sending email:",
      err && err.message ? err.message : err
    );
    throw err;
  }
};

/**
 * sendNotificationImmediate - send a Notification (email) immediately.
 * Marks the notification as sent after successful send.
 */
const sendNotificationImmediate = async (notification) => {
  try {
    const user = await User.findById(notification.user);
    if (!user) {
      console.warn(
        "[notificationService] User not found for notification:",
        notification._id
      );
      return;
    }

    const to = user.email;
    const subject = `MacroMode: ${notification.type || "Notification"}`;
    const text = notification.message || "";

    const from =
      notification.from || smtpFrom || process.env.EMAIL_FROM || smtpUser;

    await sendEmail({ to, subject, text, from });

    notification.sent = true;
    await notification.save();
  } catch (err) {
    // bubble up so caller knows sending failed if needed
    console.error(
      "[notificationService] sendNotificationImmediate failed:",
      err && err.message ? err.message : err
    );
    throw err;
  }
};

/**
 * startScheduledReminders - cron job to check scheduled notifications and send them.
 * Runs every minute (adjust schedule for production).
 */
const startScheduledReminders = () => {
  // Run every minute - in production you may change to less frequent or use a queue
  nodeCron.schedule("* * * * *", async () => {
    try {
      const now = new Date();
      // Find pending notifications scheduled at or before now
      const pending = await Notification.find({
        sent: false,
        scheduledAt: { $lte: now },
      });

      if (!pending || pending.length === 0) return;

      for (const note of pending) {
        try {
          await sendNotificationImmediate(note);
        } catch (err) {
          // Log error for this notification and continue with others
          console.error(
            `[notificationService] Failed to send scheduled notification ${note._id}:`,
            err && err.message ? err.message : err
          );
        }
      }
    } catch (err) {
      console.error(
        "[notificationService] Cron error:",
        err && err.message ? err.message : err
      );
    }
  });

  console.log(
    "[notificationService] Scheduled reminders started (running every minute)."
  );
};

module.exports = {
  startScheduledReminders,
  sendNotificationImmediate,
};
