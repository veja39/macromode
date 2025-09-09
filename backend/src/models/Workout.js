const mongoose = require("mongoose");

const WorkoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
  type: String, // e.g., Strength, Cardio
  durationMin: Number,
  exercises: [
    {
      name: String,
      sets: Number,
      reps: Number,
      weightKg: Number,
      notes: String,
    },
  ],
  caloriesBurned: Number,
});

module.exports = mongoose.model("Workout", WorkoutSchema);
