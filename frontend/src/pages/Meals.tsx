import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMeals, deleteMeal } from "../services/auth";

export default function MealsPage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterDate, setFilterDate] = useState("");
  const navigate = useNavigate();

  const fetchMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this meal?")) return;
    await deleteMeal(id);
    fetchMeals();
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  // Mock data for demonstration (remove when using real data)
  const sampleMeals =
    meals.length === 0
      ? [
          {
            _id: "1",
            name: "Power Breakfast Bowl",
            date: new Date().toISOString(),
            totalCalories: 520,
            protein: 28,
            carbs: 45,
            fat: 22,
            foods: ["Oats", "Banana", "Protein Powder", "Almonds"],
          },
          {
            _id: "2",
            name: "Beast Mode Lunch",
            date: new Date(Date.now() - 86400000).toISOString(),
            totalCalories: 680,
            protein: 45,
            carbs: 52,
            fat: 18,
            foods: ["Chicken Breast", "Brown Rice", "Broccoli", "Olive Oil"],
          },
          {
            _id: "3",
            name: "Post-Workout Fuel",
            date: new Date(Date.now() - 172800000).toISOString(),
            totalCalories: 420,
            protein: 35,
            carbs: 38,
            fat: 12,
            foods: ["Whey Protein", "Sweet Potato", "Spinach"],
          },
        ]
      : meals;

  const filteredMeals = filterDate
    ? sampleMeals.filter((meal) => meal.date?.includes(filterDate))
    : sampleMeals;

  const totalCaloriesToday = sampleMeals
    .filter(
      (meal) =>
        new Date(meal.date || "").toDateString() === new Date().toDateString()
    )
    .reduce((sum, meal) => sum + (meal.totalCalories || 0), 0);

  const getMealIcon = (name: string) => {
    if (name.toLowerCase().includes("breakfast")) return "🍳";
    if (name.toLowerCase().includes("lunch")) return "🥗";
    if (name.toLowerCase().includes("dinner")) return "🍽️";
    if (name.toLowerCase().includes("snack")) return "🍎";
    return "🍴";
  };

  const getMealTypeColor = (name: string) => {
    if (name.toLowerCase().includes("breakfast"))
      return "from-yellow-500 to-orange-500";
    if (name.toLowerCase().includes("lunch"))
      return "from-green-500 to-teal-500";
    if (name.toLowerCase().includes("dinner"))
      return "from-purple-500 to-pink-500";
    if (name.toLowerCase().includes("snack"))
      return "from-blue-500 to-cyan-500";
    return "from-indigo-500 to-purple-500";
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-emerald-900/80 to-teal-900/80 backdrop-blur-xl rounded-3xl p-8 border border-emerald-500/20 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl"></div>

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="text-5xl animate-pulse">🍽️</div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-gradient-to-r from-white via-emerald-100 to-teal-200 bg-clip-text">
                Nutrition Hub
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Track your fuel, dominate your goals
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate("/meals/add")}
              className="group bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-4 rounded-xl font-bold text-lg uppercase tracking-wide shadow-xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                ➕
              </span>
              Add Meal
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6 hover:bg-emerald-900/70 hover:border-emerald-500/40 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-400 font-bold text-sm uppercase tracking-wide mb-2">
                Today's Calories
              </p>
              <p className="text-3xl font-black text-white">
                {totalCaloriesToday}
              </p>
            </div>
            <div className="text-4xl">🔥</div>
          </div>
        </div>

        <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6 hover:bg-emerald-900/70 hover:border-emerald-500/40 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-400 font-bold text-sm uppercase tracking-wide mb-2">
                Meals Logged
              </p>
              <p className="text-3xl font-black text-white">
                {sampleMeals.length}
              </p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>

        <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6 hover:bg-emerald-900/70 hover:border-emerald-500/40 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-400 font-bold text-sm uppercase tracking-wide mb-2">
                Avg Calories/Meal
              </p>
              <p className="text-3xl font-black text-white">
                {sampleMeals.length > 0
                  ? Math.round(
                      sampleMeals.reduce(
                        (sum, meal) => sum + (meal.totalCalories || 0),
                        0
                      ) / sampleMeals.length
                    )
                  : 0}
              </p>
            </div>
            <div className="text-4xl">⚡</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="flex gap-4">
          <button
            onClick={() => setViewMode("grid")}
            className={`px-4 py-2 rounded-xl font-bold text-sm uppercase tracking-wide transition-all duration-300 ${
              viewMode === "grid"
                ? "bg-emerald-600 text-white shadow-lg"
                : "bg-emerald-900/50 text-emerald-400 hover:bg-emerald-900/70"
            }`}
          >
            🔳 Grid View
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`px-4 py-2 rounded-xl font-bold text-sm uppercase tracking-wide transition-all duration-300 ${
              viewMode === "list"
                ? "bg-emerald-600 text-white shadow-lg"
                : "bg-emerald-900/50 text-emerald-400 hover:bg-emerald-900/70"
            }`}
          >
            📋 List View
          </button>
        </div>

        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="bg-emerald-900/50 border border-emerald-500/20 rounded-xl px-4 py-2 text-white focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 transition-all duration-300"
        />
      </div>

      {/* Meals Content */}
      {filteredMeals.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-8xl mb-6">🍽️</div>
          <h3 className="text-3xl font-black text-white mb-4">
            No Meals Found
          </h3>
          <p className="text-gray-400 text-lg mb-8">
            {filterDate
              ? "No meals logged for this date."
              : "Start tracking your nutrition journey!"}
          </p>
          <button
            onClick={() => navigate("/meals/add")}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-4 rounded-xl font-bold text-lg uppercase tracking-wide transition-all duration-300 transform hover:scale-105"
          >
            🚀 Log Your First Meal
          </button>
        </div>
      ) : (
        <>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMeals.map((meal, index) => (
                <div
                  key={meal._id}
                  className="group bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6 hover:bg-emerald-900/70 hover:border-emerald-500/40 transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl group-hover:scale-110 transition-transform">
                        {getMealIcon(meal.name)}
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">
                          {meal.name}
                        </h3>
                        <p className="text-emerald-400 text-sm">
                          {new Date(meal.date || "").toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(meal._id!)}
                      className="text-red-400 hover:text-red-300 hover:scale-110 transition-all duration-300"
                    >
                      🗑️
                    </button>
                  </div>

                  <div
                    className={`bg-gradient-to-r ${getMealTypeColor(
                      meal.name
                    )} bg-opacity-20 rounded-xl p-4 mb-4`}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-black text-white mb-1">
                        {meal.totalCalories || 0}
                      </div>
                      <div className="text-sm text-gray-300 uppercase tracking-wide">
                        Calories
                      </div>
                    </div>
                  </div>

                  {(meal.protein || meal.carbs || meal.fat) && (
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="text-center p-2 bg-emerald-950/50 rounded-lg">
                        <div className="text-lg font-bold text-white">
                          {meal.protein || 0}g
                        </div>
                        <div className="text-xs text-emerald-400 uppercase">
                          Protein
                        </div>
                      </div>
                      <div className="text-center p-2 bg-emerald-950/50 rounded-lg">
                        <div className="text-lg font-bold text-white">
                          {meal.carbs || 0}g
                        </div>
                        <div className="text-xs text-emerald-400 uppercase">
                          Carbs
                        </div>
                      </div>
                      <div className="text-center p-2 bg-emerald-950/50 rounded-lg">
                        <div className="text-lg font-bold text-white">
                          {meal.fat || 0}g
                        </div>
                        <div className="text-xs text-emerald-400 uppercase">
                          Fat
                        </div>
                      </div>
                    </div>
                  )}

                  {meal.foods && meal.foods.length > 0 && (
                    <div>
                      <p className="text-emerald-400 font-bold text-sm mb-2 uppercase tracking-wide">
                        Foods:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {meal.foods.slice(0, 3).map((food, idx) => (
                          <span
                            key={idx}
                            className="bg-emerald-800/30 text-emerald-300 px-2 py-1 rounded-lg text-xs font-medium"
                          >
                            {food}
                          </span>
                        ))}
                        {meal.foods.length > 3 && (
                          <span className="bg-emerald-800/30 text-emerald-300 px-2 py-1 rounded-lg text-xs font-medium">
                            +{meal.foods.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-emerald-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-emerald-800/50 border-b border-emerald-500/20">
                    <tr>
                      <th className="text-left p-4 text-emerald-300 font-bold uppercase tracking-wide text-sm">
                        Meal
                      </th>
                      <th className="text-left p-4 text-emerald-300 font-bold uppercase tracking-wide text-sm">
                        Date
                      </th>
                      <th className="text-left p-4 text-emerald-300 font-bold uppercase tracking-wide text-sm">
                        Calories
                      </th>
                      <th className="text-left p-4 text-emerald-300 font-bold uppercase tracking-wide text-sm">
                        Macros
                      </th>
                      <th className="text-left p-4 text-emerald-300 font-bold uppercase tracking-wide text-sm">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMeals.map((meal, index) => (
                      <tr
                        key={meal._id}
                        className="border-b border-emerald-500/10 hover:bg-emerald-800/30 transition-colors duration-300"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">
                              {getMealIcon(meal.name)}
                            </span>
                            <div>
                              <div className="text-white font-bold">
                                {meal.name}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-emerald-300">
                          {new Date(meal.date || "").toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <span className="text-white font-bold text-lg">
                            {meal.totalCalories || 0}
                          </span>
                          <span className="text-emerald-400 text-sm ml-1">
                            cal
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2 text-xs">
                            {meal.protein && (
                              <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                                P: {meal.protein}g
                              </span>
                            )}
                            {meal.carbs && (
                              <span className="bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">
                                C: {meal.carbs}g
                              </span>
                            )}
                            {meal.fat && (
                              <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                                F: {meal.fat}g
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleDelete(meal._id!)}
                            className="bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 px-3 py-2 rounded-lg font-bold text-sm uppercase tracking-wide transition-all duration-300 hover:scale-105"
                          >
                            🗑️ Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
