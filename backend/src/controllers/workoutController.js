const Workout = require("../models/Workout");

// Create a new workout
exports.createWorkout = async (req, res, next) => {
  try {
    const payload = { ...req.body, user: req.user.id };
    const workout = new Workout(payload);
    await workout.save();
    res.status(201).json(workout);
  } catch (err) {
    next(err);
  }
};

// Get all workouts of a user
exports.getWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.find({ user: req.user.id }).sort("-date");
    res.json(workouts);
  } catch (err) {
    next(err);
  }
};

// Get single workout by id
exports.getWorkoutById = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!workout) return res.status(404).json({ message: "Not found" });
    res.json(workout);
  } catch (err) {
    next(err);
  }
};

// Update workout
exports.updateWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(workout);
  } catch (err) {
    next(err);
  }
};

// Delete workout
exports.deleteWorkout = async (req, res, next) => {
  try {
    await Workout.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};
