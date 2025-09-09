const Notification = require("../models/Notification");
const notificationService = require("../services/notificationService");

exports.createNotification = async (req, res, next) => {
  try {
    const payload = { ...req.body, user: req.user.id };
    const note = new Notification(payload);
    await note.save();
    // if scheduledAt in the future, notificationService will pick it up in cron
    if (!note.scheduledAt) {
      // immediate send
      await notificationService.sendNotificationImmediate(note);
      note.sent = true;
      await note.save();
    }
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
};

exports.getNotifications = async (req, res, next) => {
  try {
    const notes = await Notification.find({ user: req.user.id }).sort(
      "-createdAt"
    );
    res.json(notes);
  } catch (err) {
    next(err);
  }
};
