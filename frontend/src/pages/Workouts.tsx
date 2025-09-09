import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getWorkouts, deleteWorkout } from "../services/workout";

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState<any[]>([]);
  const navigate = useNavigate();

  const fetchWorkouts = async () => {
    const data = await getWorkouts();
    setWorkouts(data);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this workout?")) return;
    await deleteWorkout(id);
    fetchWorkouts();
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            My Workouts
          </h1>
          <button
            onClick={() => navigate("/workouts/add")}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-5 py-2 rounded-xl font-semibold transition-all hover:scale-105"
          >
            + Add Workout
          </button>
        </div>

        {/* Workouts List */}
        <div className="grid md:grid-cols-2 gap-6">
          {workouts.length === 0 && (
            <div className="col-span-full p-12 text-center bg-slate-800/50 backdrop-blur-md rounded-3xl border border-slate-700 text-gray-300">
              No workouts logged yet. Start by adding a new workout!
            </div>
          )}

          {workouts.map((w) => (
            <div
              key={w._id}
              className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-3xl p-6 shadow-lg transition-all hover:scale-105"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">{w.type}</h2>
                  <p className="text-gray-400 text-sm">
                    {new Date(w.date || "").toLocaleDateString()} •{" "}
                    {w.durationMin} min
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(w._id!)}
                  className="text-red-500 hover:text-white border border-red-500 hover:bg-red-500/20 px-3 py-1 rounded-lg transition-all"
                >
                  Delete
                </button>
              </div>

              {w.exercises && w.exercises.length > 0 && (
                <div className="space-y-2">
                  {w.exercises.map((ex: any, idx: number) => (
                    <div
                      key={idx}
                      className="bg-gray-900/50 border border-gray-700 p-3 rounded-xl"
                    >
                      <h3 className="text-white font-semibold">{ex.name}</h3>
                      <p className="text-gray-400 text-sm">
                        Sets: {ex.sets}, Reps: {ex.reps}, Weight: {ex.weightKg}
                        kg
                      </p>
                      {ex.notes && (
                        <p className="text-gray-400 text-xs mt-1">{ex.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {w.caloriesBurned && (
                <p className="mt-3 text-yellow-400 font-semibold">
                  Calories Burned: {w.caloriesBurned} kcal
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
