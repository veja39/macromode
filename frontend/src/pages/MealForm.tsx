import { useState } from "react";
import { createMeal } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function MealForm() {
  const navigate = useNavigate();
  const [meal, setMeal] = useState<Meal>({
    name: "",
    items: [{ name: "", quantity: "", calories: "" }],
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [mealType, setMealType] = useState("breakfast");

  const handleItemChange = (index: number, field: string, value: string) => {
    const newItems = [...meal.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setMeal({ ...meal, items: newItems });
  };

  const addItem = () => {
    setMeal({
      ...meal,
      items: [...meal.items, { name: "", quantity: "", calories: "" }],
    });
  };

  const removeItem = (index: number) => {
    if (meal.items.length > 1) {
      const newItems = meal.items.filter((_, i) => i !== index);
      setMeal({ ...meal, items: newItems });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Calculate totalCalories
      const totalCalories = meal.items.reduce(
        (sum, item) => sum + (parseInt(item.calories || "0") || 0),
        0
      );

      await createMeal({
        ...meal,
        totalCalories,
        type: mealType,
        date: new Date().toISOString(),
      });
      navigate("/meals");
    } catch (error) {
      console.error("Error creating meal:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalCalories = meal.items.reduce(
    (sum, item) => sum + (parseInt(item.calories || "0") || 0),
    0
  );

  const mealTypeOptions = [
    {
      value: "breakfast",
      label: "Breakfast",
      icon: "🍳",
      color: "from-yellow-500 to-orange-500",
    },
    {
      value: "lunch",
      label: "Lunch",
      icon: "🥗",
      color: "from-green-500 to-emerald-500",
    },
    {
      value: "dinner",
      label: "Dinner",
      icon: "🍽️",
      color: "from-purple-500 to-pink-500",
    },
    {
      value: "snack",
      label: "Snack",
      icon: "🍎",
      color: "from-blue-500 to-cyan-500",
    },
  ];

  const quickFoodSuggestions = {
    breakfast: [
      "Oatmeal",
      "Eggs",
      "Banana",
      "Greek Yogurt",
      "Toast",
      "Protein Shake",
    ],
    lunch: [
      "Chicken Breast",
      "Brown Rice",
      "Salad",
      "Quinoa",
      "Vegetables",
      "Salmon",
    ],
    dinner: ["Lean Beef", "Sweet Potato", "Broccoli", "Fish", "Pasta", "Tofu"],
    snack: [
      "Almonds",
      "Apple",
      "Protein Bar",
      "Berries",
      "Cottage Cheese",
      "Crackers",
    ],
  };

  const addSuggestion = (suggestion: string) => {
    const emptyItemIndex = meal.items.findIndex((item) => !item.name);
    if (emptyItemIndex >= 0) {
      handleItemChange(emptyItemIndex, "name", suggestion);
    } else {
      setMeal({
        ...meal,
        items: [
          ...meal.items,
          { name: suggestion, quantity: "", calories: "" },
        ],
      });
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-emerald-900/80 to-teal-900/80 backdrop-blur-xl rounded-3xl p-8 border border-emerald-500/20 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl"></div>

        <div className="relative z-10 flex items-center gap-4">
          <div className="text-5xl animate-pulse">🍽️</div>
          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-gradient-to-r from-white via-emerald-100 to-teal-200 bg-clip-text">
              Log New Meal
            </h1>
            <p className="text-gray-400 text-lg mt-2">
              Fuel your body, track your progress
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Meal Type Selection */}
            <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6">
              <h3 className="text-xl font-black text-white mb-6 flex items-center gap-3">
                <span className="text-2xl">🎯</span>
                Meal Type
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {mealTypeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setMealType(option.value)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      mealType === option.value
                        ? "border-emerald-500 bg-emerald-500/20 shadow-lg shadow-emerald-500/25"
                        : "border-emerald-500/20 hover:border-emerald-500/40 bg-emerald-950/50"
                    }`}
                  >
                    <div className="text-3xl mb-2">{option.icon}</div>
                    <div className="text-white font-bold text-sm uppercase tracking-wide">
                      {option.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Meal Name */}
            <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6">
              <label className="block text-emerald-300 font-bold text-sm uppercase tracking-wide mb-4">
                <span className="flex items-center gap-2">
                  <span className="text-xl">📝</span>
                  Meal Name
                </span>
              </label>
              <input
                type="text"
                placeholder="e.g., Power Breakfast Bowl"
                value={meal.name}
                onChange={(e) => setMeal({ ...meal, name: e.target.value })}
                className="w-full bg-emerald-950/50 border-2 border-emerald-700 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:border-emerald-500 focus:bg-emerald-950/70 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 text-lg"
                required
              />
            </div>

            {/* Food Items */}
            <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black text-white flex items-center gap-3">
                  <span className="text-2xl">🥘</span>
                  Food Items
                </h3>
                <button
                  type="button"
                  onClick={addItem}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl font-bold text-sm uppercase tracking-wide transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                >
                  <span className="text-lg">➕</span>
                  Add Item
                </button>
              </div>

              <div className="space-y-4">
                {meal.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="group bg-emerald-950/50 border border-emerald-700 rounded-xl p-4 hover:border-emerald-500/40 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">🍴</span>
                      <span className="text-emerald-300 font-bold text-sm uppercase tracking-wide">
                        Item #{idx + 1}
                      </span>
                      {meal.items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="ml-auto text-red-400 hover:text-red-300 hover:scale-110 transition-all duration-300"
                        >
                          🗑️
                        </button>
                      )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-emerald-400 font-medium text-xs uppercase tracking-wide mb-2">
                          Food Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g., Chicken Breast"
                          value={item.name}
                          onChange={(e) =>
                            handleItemChange(idx, "name", e.target.value)
                          }
                          className="w-full bg-emerald-950/70 border border-emerald-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:border-emerald-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-emerald-400 font-medium text-xs uppercase tracking-wide mb-2">
                          Quantity
                        </label>
                        <input
                          type="text"
                          placeholder="e.g., 200g"
                          value={item.quantity}
                          onChange={(e) =>
                            handleItemChange(idx, "quantity", e.target.value)
                          }
                          className="w-full bg-emerald-950/70 border border-emerald-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:border-emerald-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-emerald-400 font-medium text-xs uppercase tracking-wide mb-2">
                          Calories
                        </label>
                        <input
                          type="number"
                          placeholder="0"
                          value={item.calories || ""}
                          onChange={(e) =>
                            handleItemChange(idx, "calories", e.target.value)
                          }
                          className="w-full bg-emerald-950/70 border border-emerald-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:border-emerald-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                          min="0"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6">
              <label className="block text-emerald-300 font-bold text-sm uppercase tracking-wide mb-4">
                <span className="flex items-center gap-2">
                  <span className="text-xl">💭</span>
                  Notes (Optional)
                </span>
              </label>
              <textarea
                placeholder="Any additional notes about this meal..."
                value={meal.notes}
                onChange={(e) => setMeal({ ...meal, notes: e.target.value })}
                rows={4}
                className="w-full bg-emerald-950/50 border-2 border-emerald-700 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:border-emerald-500 focus:bg-emerald-950/70 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 resize-none"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Calorie Summary */}
            <div className="bg-gradient-to-br from-emerald-800/60 to-teal-800/60 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-6">
              <h3 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                <span className="text-2xl">🔥</span>
                Total Calories
              </h3>

              <div className="text-center">
                <div className="text-4xl font-black text-emerald-300 mb-2">
                  {totalCalories}
                </div>
                <div className="text-emerald-400 font-medium uppercase tracking-wide text-sm">
                  Calories
                </div>
              </div>

              {totalCalories > 0 && (
                <div className="mt-4 p-3 bg-emerald-900/50 rounded-lg">
                  <div className="text-center text-sm text-emerald-300">
                    🎯 Great! You're tracking your fuel
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6">
              <h3 className="text-lg font-black text-white mb-4 flex items-center gap-3">
                <span className="text-2xl">💡</span>
                Quick Add
              </h3>

              <div className="space-y-3">
                <div className="text-emerald-400 font-medium text-sm uppercase tracking-wide">
                  Popular{" "}
                  {mealTypeOptions.find((opt) => opt.value === mealType)?.label}{" "}
                  Foods:
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {quickFoodSuggestions[mealType].map((suggestion, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => addSuggestion(suggestion)}
                      className="bg-emerald-950/50 hover:bg-emerald-800/30 border border-emerald-700 hover:border-emerald-500/40 rounded-lg px-3 py-2 text-emerald-300 hover:text-white font-medium text-xs transition-all duration-300 transform hover:scale-105"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                type="submit"
                disabled={
                  loading ||
                  !meal.name ||
                  meal.items.some((item) => !item.name || !item.quantity)
                }
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-gray-600 disabled:to-gray-700 text-white py-4 rounded-xl font-black text-lg uppercase tracking-wide shadow-xl hover:shadow-emerald-500/25 disabled:shadow-none transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Saving Meal...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl">🚀</span>
                    <span>Save Meal</span>
                  </div>
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate("/meals")}
                className="w-full bg-emerald-900/50 hover:bg-emerald-800/50 border-2 border-emerald-500/30 hover:border-emerald-400/50 text-emerald-300 hover:text-white py-3 rounded-xl font-bold uppercase tracking-wide transition-all duration-300 transform hover:scale-[1.02]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
