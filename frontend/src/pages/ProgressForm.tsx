import { useState } from "react";
import { createProgress } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function ProgressForm() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<Progress>({
    weightKg: 0,
    bodyFatPercent: 0,
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createProgress(progress);
    navigate("/progress");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-3xl p-8 shadow-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-white text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
          Add Progress
        </h2>

        <input
          type="number"
          placeholder="Weight (kg)"
          value={progress.weightKg || ""}
          onChange={(e) =>
            setProgress({ ...progress, weightKg: e.target.valueAsNumber })
          }
          className="w-full p-3 rounded-xl bg-slate-900 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-emerald-400 transition"
          required
        />

        <input
          type="number"
          placeholder="Body Fat (%)"
          value={progress.bodyFatPercent || ""}
          onChange={(e) =>
            setProgress({ ...progress, bodyFatPercent: e.target.valueAsNumber })
          }
          className="w-full p-3 rounded-xl bg-slate-900 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-emerald-400 transition"
        />

        <textarea
          placeholder="Notes"
          value={progress.notes || ""}
          onChange={(e) => setProgress({ ...progress, notes: e.target.value })}
          className="w-full p-3 rounded-xl bg-slate-900 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-emerald-400 transition"
        />

        <button
          type="submit"
          className="w-full py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg transition-all transform hover:scale-105"
        >
          Save Progress
        </button>
      </form>
    </div>
  );
}
