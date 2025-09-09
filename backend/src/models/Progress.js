const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
  weightKg: Number,
  bodyFatPercent: Number,
  notes: String,
});

module.exports = mongoose.model("Progress", ProgressSchema);
