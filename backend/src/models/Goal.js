const mongoose = require("mongoose");

const GoalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: {
    type: String,
    enum: ["weight", "bodyfat", "strength", "endurance", "custom"],
    default: "custom",
  },
  targetValue: Number,
  startValue: Number,
  unit: String,
  startDate: { type: Date, default: Date.now },
  targetDate: Date,
  completed: { type: Boolean, default: false },
});

module.exports = mongoose.model("Goal", GoalSchema);
