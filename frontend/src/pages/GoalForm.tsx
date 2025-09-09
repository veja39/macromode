import { useState } from "react";
import { createGoal } from "../services/auth";
import { useNavigate } from "react-router-dom";

interface Goal {
  type: "weight" | "bodyfat" | "strength" | "endurance" | "custom";
  startValue: number;
  targetValue: number;
  unit: string;
  targetDate?: string;
}

export default function GoalForm() {
  const navigate = useNavigate();
  const [goal, setGoal] = useState<Goal>({
    type: "custom",
    targetValue: 0,
    startValue: 0,
    unit: "",
    targetDate: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createGoal(goal);
    navigate("/goals");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-3xl p-8 shadow-lg"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
          Add New Goal
        </h2>

        <label className="block mb-4">
          <span className="text-gray-300 mb-1 block">Goal Type</span>
          <select
            value={goal.type}
            onChange={(e) =>
              setGoal({ ...goal, type: e.target.value as Goal["type"] })
            }
            className="w-full p-3 rounded-xl border border-gray-600 bg-slate-900 text-white focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
          >
            <option value="weight">Weight</option>
            <option value="bodyfat">Body Fat</option>
            <option value="strength">Strength</option>
            <option value="endurance">Endurance</option>
            <option value="custom">Custom</option>
          </select>
        </label>

        <label className="block mb-4">
          <span className="text-gray-300 mb-1 block">Start Value</span>
          <input
            type="number"
            placeholder="Start Value"
            value={goal.startValue}
            onChange={(e) =>
              setGoal({ ...goal, startValue: e.target.valueAsNumber })
            }
            className="w-full p-3 rounded-xl border border-gray-600 bg-slate-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-300 mb-1 block">Target Value</span>
          <input
            type="number"
            placeholder="Target Value"
            value={goal.targetValue}
            onChange={(e) =>
              setGoal({ ...goal, targetValue: e.target.valueAsNumber })
            }
            className="w-full p-3 rounded-xl border border-gray-600 bg-slate-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-300 mb-1 block">Unit (e.g., kg, %)</span>
          <input
            type="text"
            placeholder="Unit"
            value={goal.unit}
            onChange={(e) => setGoal({ ...goal, unit: e.target.value })}
            className="w-full p-3 rounded-xl border border-gray-600 bg-slate-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
            required
          />
        </label>

        <label className="block mb-6">
          <span className="text-gray-300 mb-1 block">Target Date</span>
          <input
            type="date"
            value={goal.targetDate}
            onChange={(e) => setGoal({ ...goal, targetDate: e.target.value })}
            className="w-full p-3 rounded-xl border border-gray-600 bg-slate-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
          />
        </label>

        <button
          type="submit"
          className="w-full py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg transition-all transform hover:scale-105"
        >
          Save Goal
        </button>
      </form>
    </div>
  );
}
