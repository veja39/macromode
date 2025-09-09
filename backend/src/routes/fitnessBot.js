// src/routes/fitnessBot.js
const express = require("express");
const axios = require("axios");
const { getUserFitnessData } = require("../services/userService");
const router = express.Router();

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-3.5-turbo"; // set in .env (or gpt-4o-mini etc.)

// POST /api/fitness-bot
// body: { userId, message }
router.post("/", async (req, res) => {
  try {
    const { userId, message } = req.body;
    console.log(userId);
    if (!userId || !message) {
      return res.status(400).json({ error: "Missing userId or message" });
    }

    // fetch user data
    const userData = await getUserFitnessData(userId);
    if (!userData) return res.status(404).json({ error: "User not found" });

    // convert to JSON string for prompt (trim large arrays if you want)
    const userDataJson = JSON.stringify(userData, null, 2);

    // build prompt - keep it concise but include JSON
    const prompt = `
You are a friendly, actionable fitness coach. Use the following USER DATA to provide a concise, personalized reply.

USER DATA (JSON):
${userDataJson}

User message:
"${message}"

Instructions:
1) Start with a one-sentence empathetic opener.
2) Give 3 short actionable suggestions tailored to the user's data (workouts, meals, goals, progress).
3) If helpful, suggest 1 small micro-goal for the next 7 days.
4) Keep the reply under ~220 words. Be polite and motivating.
`;

    // call OpenAI REST API using axios
    const openaiResponse = await axios.post(
      OPENAI_URL,
      {
        model: OPENAI_MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 450,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    const reply =
      openaiResponse.data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response right now.";

    return res.json({ reply: reply.trim() });
  } catch (err) {
    console.error(
      "Fitness bot error:",
      err?.response?.data || err.message || err
    );
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
