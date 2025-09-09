const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const mealController = require("../controllers/mealController");

router.post("/", auth, mealController.createMeal);
router.get("/", auth, mealController.getMeals);
router.get("/:id", auth, mealController.getMealById);
router.put("/:id", auth, mealController.updateMeal);
router.delete("/:id", auth, mealController.deleteMeal);

// suggestion (integration)
router.get("/suggestions/search", auth, mealController.searchMealSuggestions);
router.get("/suggestions/:id", auth, mealController.getSuggestionById);

module.exports = router;
