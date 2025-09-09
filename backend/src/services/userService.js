// src/services/userService.js
const User = require("../models/User");
const Meal = require("../models/Meal");
const Workout = require("../models/Workout");
const Goal = require("../models/Goal");
const Progress = require("../models/Progress");

const getUserFitnessData = async (userId) => {
  // Fetch basic user (exclude password)
  const user = await User.findById(userId).select("-password -__v").lean();

  if (!user) return null;

  // Last 50 meals (most recent)
  const meals = await Meal.find({ user: userId })
    .sort({ date: -1 })
    .limit(50)
    .lean();

  // Last 50 workouts
  const workouts = await Workout.find({ user: userId })
    .sort({ date: -1 })
    .limit(50)
    .lean();

  // All goals
  const goals = await Goal.find({ user: userId }).lean();

  // Progress entries (last 100)
  const progress = await Progress.find({ user: userId })
    .sort({ date: -1 })
    .limit(100)
    .lean();

  // Simple aggregates (example — adjust to your needs)
  const now = new Date();
  const todayStr = now.toDateString();

  // calories today
  const totalCaloriesToday = meals
    .filter((m) => new Date(m.date).toDateString() === todayStr)
    .reduce((s, m) => s + (m.totalCalories || 0), 0);

  // protein today (if items include proteinG)
  const totalProteinToday = meals
    .flatMap((m) => m.items || [])
    .reduce((s, it) => s + (it.proteinG || 0), 0);

  // last workout date
  const lastWorkout = workouts.length ? workouts[0].date : null;

  // simple goal summary
  const goalSummary = (goals || []).map((g) => ({
    id: g._id,
    type: g.type,
    startValue: g.startValue,
    targetValue: g.targetValue,
    unit: g.unit,
    startDate: g.startDate,
    targetDate: g.targetDate,
    completed: g.completed,
  }));

  // progress trend (most recent weight entries)
  const weightTrend = progress
    .filter((p) => p.weightKg !== undefined && p.weightKg !== null)
    .map((p) => ({ date: p.date, weightKg: p.weightKg }))
    .slice(0, 50);

  // Compose structured object
  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      heightCm: user.heightCm,
      weightKg: user.weightKg, // optional if stored
      gender: user.gender,
      preferences: user.preferences || {},
      createdAt: user.createdAt,
    },
    aggregates: {
      totalCaloriesToday,
      totalProteinToday,
      lastWorkout,
      mealsCount: meals.length,
      workoutsCount: workouts.length,
      goalsCount: goals.length,
      progressCount: progress.length,
    },
    goals: goalSummary,
    meals, // most recent meals with items
    workouts,
    progress: weightTrend,
  };
};

module.exports = { getUserFitnessData };
