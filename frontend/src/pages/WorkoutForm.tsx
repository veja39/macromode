import { useState } from "react";
import { createWorkout } from "../services/workout";
import { useNavigate } from "react-router-dom";

export default function WorkoutForm() {
  const navigate = useNavigate();
  const [workout, setWorkout] = useState<any>({
    type: "",
    durationMin: 0,
    exercises: [{ name: "", sets: 0, reps: 0, weightKg: 0, notes: "" }],
    caloriesBurned: 0,
  });

  const handleExerciseChange = (index: number, field: string, value: any) => {
    const newExercises = [...workout.exercises];
    newExercises[index] = { ...newExercises[index], [field]: value };
    setWorkout({ ...workout, exercises: newExercises });
  };

  const addExercise = () => {
    setWorkout({
      ...workout,
      exercises: [
        ...workout.exercises,
        { name: "", sets: 0, reps: 0, weightKg: 0, notes: "" },
      ],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createWorkout(workout);
    navigate("/workouts");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 flex items-center justify-center">
      <form
        className="w-full max-w-3xl bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-3xl p-8 shadow-lg space-y-6"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 text-center">
          Add New Workout
        </h2>

        {/* Workout Type & Duration */}
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Workout Type (Strength, Cardio)"
            value={workout.type}
            onChange={(e) => setWorkout({ ...workout, type: e.target.value })}
            className="border border-gray-600 rounded-xl p-3 bg-slate-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
            required
          />
          <input
            type="number"
            placeholder="Duration (minutes)"
            value={workout.durationMin}
            onChange={(e) =>
              setWorkout({ ...workout, durationMin: e.target.valueAsNumber })
            }
            className="border border-gray-600 rounded-xl p-3 bg-slate-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
            required
          />
        </div>

        {/* Exercises */}
        {workout.exercises.map((ex: any, idx: number) => (
          <div
            key={idx}
            className="bg-gray-900/50 border border-gray-700 rounded-2xl p-4 space-y-3"
          >
            <input
              type="text"
              placeholder="Exercise Name"
              value={ex.name}
              onChange={(e) =>
                handleExerciseChange(idx, "name", e.target.value)
              }
              className="border border-gray-600 rounded-xl p-2 w-full bg-slate-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
              required
            />
            <div className="grid md:grid-cols-3 gap-2">
              <input
                type="number"
                placeholder="Sets"
                value={ex.sets}
                onChange={(e) =>
                  handleExerciseChange(idx, "sets", e.target.valueAsNumber)
                }
                className="border border-gray-600 rounded-xl p-2 bg-slate-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
              />
              <input
                type="number"
                placeholder="Reps"
                value={ex.reps}
                onChange={(e) =>
                  handleExerciseChange(idx, "reps", e.target.valueAsNumber)
                }
                className="border border-gray-600 rounded-xl p-2 bg-slate-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
              />
              <input
                type="number"
                placeholder="Weight (kg)"
                value={ex.weightKg}
                onChange={(e) =>
                  handleExerciseChange(idx, "weightKg", e.target.valueAsNumber)
                }
                className="border border-gray-600 rounded-xl p-2 bg-slate-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
              />
            </div>
            <textarea
              placeholder="Notes"
              value={ex.notes}
              onChange={(e) =>
                handleExerciseChange(idx, "notes", e.target.value)
              }
              className="border border-gray-600 rounded-xl p-2 w-full bg-slate-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addExercise}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold transition-all"
        >
          + Add Exercise
        </button>

        <input
          type="number"
          placeholder="Calories Burned"
          value={workout.caloriesBurned}
          onChange={(e) =>
            setWorkout({ ...workout, caloriesBurned: e.target.valueAsNumber })
          }
          className="border border-gray-600 rounded-xl p-3 w-full bg-slate-900 text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 transition"
        />

        <button
          type="submit"
          className="w-full py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg transition-all transform hover:scale-105"
        >
          Save Workout
        </button>
      </form>
    </div>
  );
}
