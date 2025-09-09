import api from "./api";

export interface Exercise {
  name: string;
  sets?: number;
  reps?: number;
  weightKg?: number;
  notes?: string;
}

export interface Workout {
  _id?: string;
  user?: string;
  date?: string;
  type: string;
  durationMin?: number;
  exercises: Exercise[];
  caloriesBurned?: number;
}

// CRUD operations
export const getWorkouts = async (): Promise<Workout[]> => {
  const res = await api.get("/workouts");
  return res.data;
};

export const getWorkoutById = async (id: string): Promise<Workout> => {
  const res = await api.get(`/workouts/${id}`);
  return res.data;
};

export const createWorkout = async (workout: Workout): Promise<Workout> => {
  const res = await api.post("/workouts", workout);
  return res.data;
};

export const updateWorkout = async (
  id: string,
  workout: Workout
): Promise<Workout> => {
  const res = await api.put(`/workouts/${id}`, workout);
  return res.data;
};

export const deleteWorkout = async (id: string) => {
  await api.delete(`/workouts/${id}`);
};
