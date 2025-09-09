const Meal = require("../models/Meal");
const suggestionService = require("../services/suggestionService");

exports.createMeal = async (req, res, next) => {
  try {
    const payload = { ...req.body, user: req.user.id };
    const meal = new Meal(payload);
    await meal.save();
    res.status(201).json(meal);
  } catch (err) {
    next(err);
  }
};

exports.getMeals = async (req, res, next) => {
  try {
    const meals = await Meal.find({ user: req.user.id }).sort("-date");
    res.json(meals);
  } catch (err) {
    next(err);
  }
};

exports.getMealById = async (req, res, next) => {
  try {
    const meal = await Meal.findOne({ _id: req.params.id, user: req.user.id });
    if (!meal) return res.status(404).json({ message: "Not found" });
    res.json(meal);
  } catch (err) {
    next(err);
  }
};

exports.updateMeal = async (req, res, next) => {
  try {
    const meal = await Meal.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(meal);
  } catch (err) {
    next(err);
  }
};

exports.deleteMeal = async (req, res, next) => {
  try {
    await Meal.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};

// Suggestion routes
exports.searchMealSuggestions = async (req, res, next) => {
  try {
    const { q, calories, diet } = req.query; // q: search term
    const results = await suggestionService.searchRecipes({
      q,
      calories,
      diet,
      user: req.user,
    });
    res.json(results);
  } catch (err) {
    next(err);
  }
};

exports.getSuggestionById = async (req, res, next) => {
  try {
    const result = await suggestionService.getRecipeById(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};
