import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTrash,
  FaPlus,
  FaBullseye,
  FaRegCalendarAlt,
  FaChartLine,
  FaTrophy,
  FaBolt,
} from "react-icons/fa";
import { getGoals, deleteGoal } from "../services/auth";

interface Goal {
  _id?: string;
  type: string;
  targetValue: number;
  startValue: number;
  unit: string;
  targetDate?: string;
  completed: boolean;
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const fetchGoals = async () => {
    setIsLoading(true);
    try {
      const data = await getGoals();
      setGoals(data);
    } catch (error) {
      console.error("Error fetching goals:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this goal? This action cannot be undone.")) return;
    try {
      await deleteGoal(id);
      fetchGoals();
    } catch (error) {
      console.error("Error deleting goal:", error);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const getGoalIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "weight loss":
        return <FaChartLine className="w-6 h-6 text-red-500" />;
      case "muscle gain":
        return <FaBolt className="w-6 h-6 text-blue-500" />;
      case "body fat":
        return <FaBullseye className="w-6 h-6 text-orange-500" />;
      default:
        return <FaTrophy className="w-6 h-6 text-purple-500" />;
    }
  };

  const calculateProgress = (goal: Goal) => {
    if (goal.completed) return 100;
    const start = goal.startValue;
    const target = goal.targetValue;
    const current = start; // TODO: replace with actual current progress
    if (
      goal.type.toLowerCase().includes("loss") ||
      goal.type.toLowerCase().includes("fat")
    ) {
      return Math.max(
        0,
        Math.min(100, ((start - current) / (start - target)) * 100)
      );
    } else {
      return Math.max(
        0,
        Math.min(100, ((current - start) / (target - start)) * 100)
      );
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-500 border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              My Goals
            </h1>
            <p className="text-slate-400 mt-2">
              Track your fitness journey and achieve your targets
            </p>
          </div>
          <button
            className="group bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2"
            onClick={() => navigate("/goals/add")}
          >
            <FaPlus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            Add New Goal
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-sm">Total Goals</p>
              <p className="text-3xl font-bold text-white">{goals.length}</p>
            </div>
            <FaBullseye className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-sm">Completed</p>
              <p className="text-3xl font-bold text-green-400">
                {goals.filter((g) => g.completed).length}
              </p>
            </div>
            <FaTrophy className="w-8 h-8 text-green-400" />
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-sm">In Progress</p>
              <p className="text-3xl font-bold text-blue-400">
                {goals.filter((g) => !g.completed).length}
              </p>
            </div>
            <FaBolt className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        {/* Goals */}
        {goals.length === 0 ? (
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-12 text-center">
            <FaBullseye className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-300 mb-2">
              No Goals Yet
            </h3>
            <p className="text-slate-400 mb-6">
              Start your fitness journey by setting your first goal
            </p>
            <button
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 flex items-center gap-2 mx-auto"
              onClick={() => navigate("/goals/add")}
            >
              <FaPlus className="w-5 h-5" />
              Create Your First Goal
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {goals.map((goal) => {
              const progress = calculateProgress(goal);
              const progressColor = getProgressColor(progress);
              return (
                <div
                  key={goal._id}
                  className="bg-slate-800 rounded-2xl border border-slate-700 p-6 hover:scale-105 transition"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      {getGoalIcon(goal.type)}
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {goal.type}
                        </h3>
                        <p className="text-slate-400 text-sm">
                          {goal.startValue} → {goal.targetValue} {goal.unit}
                        </p>
                      </div>
                    </div>
                    {goal.completed && (
                      <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs">
                        Complete
                      </span>
                    )}
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-white">
                        {Math.round(progress)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${progressColor}`}
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  {goal.targetDate && (
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <FaRegCalendarAlt className="w-4 h-4" />
                      <span>
                        Target: {new Date(goal.targetDate).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-end pt-4 border-t border-slate-700">
                    <button
                      onClick={() => handleDelete(goal._id!)}
                      className="bg-red-500/20 text-red-400 p-2 rounded-lg hover:bg-red-500 hover:text-white"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
