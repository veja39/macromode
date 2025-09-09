import { useEffect, useState } from "react";
import { getProgress, deleteProgress } from "../services/auth";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function ProgressPage() {
  const [progress, setProgress] = useState<Progress[]>([]);
  const navigate = useNavigate();

  const fetchProgress = async () => {
    const data = await getProgress();
    setProgress(data);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this entry?")) return;
    await deleteProgress(id);
    fetchProgress();
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            Progress Tracker
          </h1>
          <button
            onClick={() => navigate("/progress/add")}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-5 py-2 rounded-xl font-semibold transition-all hover:scale-105"
          >
            + Add Progress
          </button>
        </div>

        {/* Chart */}
        {progress.length > 0 && (
          <div className="mb-6 bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-3xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-3">
              Weight Trend
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={progress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(v) => new Date(v).toLocaleDateString()}
                  stroke="#9ca3af"
                />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    borderRadius: "8px",
                  }}
                  labelFormatter={(v) => new Date(v).toLocaleDateString()}
                />
                <Line
                  type="monotone"
                  dataKey="weightKg"
                  stroke="#4ade80"
                  strokeWidth={3}
                  dot={{ r: 4, stroke: "#4ade80", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-3xl shadow-lg">
          <table className="min-w-full divide-y divide-slate-700">
            <thead className="bg-slate-900/80">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-300">
                  Date
                </th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-300">
                  Weight (kg)
                </th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-300">
                  Body Fat (%)
                </th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-300">
                  Notes
                </th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {progress.length > 0 ? (
                progress.map((p) => (
                  <tr
                    key={p._id}
                    className="hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="px-4 py-2 text-gray-200">
                      {p.date ? new Date(p.date).toLocaleDateString() : "-"}
                    </td>
                    <td className="px-4 py-2 text-gray-200">
                      {p.weightKg || "-"}
                    </td>
                    <td className="px-4 py-2 text-gray-200">
                      {p.bodyFatPercent || "-"}
                    </td>
                    <td className="px-4 py-2 text-gray-200">
                      {p.notes || "-"}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition-all"
                        onClick={() => handleDelete(p._id!)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-gray-400"
                  >
                    No progress entries yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
