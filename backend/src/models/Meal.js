const mongoose = require("mongoose");

const MealSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
  name: String,
  items: [
    {
      name: String,
      quantity: String,
      calories: Number,
      proteinG: Number,
      carbsG: Number,
      fatsG: Number,
    },
  ],
  totalCalories: Number,
  notes: String,
});

module.exports = mongoose.model("Meal", MealSchema);
