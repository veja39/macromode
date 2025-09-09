// src/services/suggestionService.js
const axios = require("axios");

/**
 * Service that proxies to an external recipe/nutrition API (e.g., Spoonacular, Edamam).
 * If no API key/configured, returns a lightweight mocked set so frontend can develop.
 */

const searchRecipes = async ({ q, calories, diet, user }) => {
  const apiKey = process.env.SUGGESTION_API_KEY;
  const apiUrl = process.env.SUGGESTION_API_URL; // e.g., spoonacular complexSearch

  // mocked fallback if no API configured
  if (!apiKey || !apiUrl) {
    return {
      results: [
        {
          id: "mock-1",
          title: `Quick ${q || "meal"} (mock)`,
          calories: 400,
          protein: 25,
        },
        {
          id: "mock-2",
          title: `Balanced ${q || "meal"} (mock)`,
          calories: 550,
          protein: 30,
        },
      ],
    };
  }

  try {
    const params = { apiKey, query: q, number: 10 };
    // spoonacular uses different param names for calorie filter; adapt as needed for your API
    if (calories) params.maxCalories = calories;
    if (diet) params.diet = diet;

    const resp = await axios.get(apiUrl, { params });
    // Normalize response for frontend - many APIs return `results` or an array directly
    return { results: resp.data.results || resp.data };
  } catch (err) {
    console.error(
      "searchRecipes error",
      err && err.message ? err.message : err
    );
    // propagate error so caller can handle HTTP error codes
    throw err;
  }
};

const getRecipeById = async (id) => {
  const apiKey = process.env.SUGGESTION_API_KEY;
  const recipeInfoUrl = process.env.SUGGESTION_RECIPE_URL; // optional full-info endpoint

  if (!apiKey || !recipeInfoUrl) {
    // mocked fallback when no real API configured
    return {
      id,
      title: `Recipe ${id} (mock)`,
      instructions: "No instructions - mock.",
    };
  }

  try {
    // Example: `${recipeInfoUrl}/${id}/information` or similar depending on API
    const url = recipeInfoUrl.endsWith("/")
      ? `${recipeInfoUrl}${id}`
      : `${recipeInfoUrl}/${id}`;
    const resp = await axios.get(url, { params: { apiKey } });
    return resp.data;
  } catch (err) {
    console.error(
      "getRecipeById error",
      err && err.message ? err.message : err
    );
    throw err;
  }
};

module.exports = {
  searchRecipes,
  getRecipeById,
};
