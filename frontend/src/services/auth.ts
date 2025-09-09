import api from "./api";

export const register = async (userData: any) => {
  const res = await api.post("/auth/register", userData);
  return res.data; // { token, user }
};

export const login = async (email: string, password: string) => {
  const res = await api.post(`/auth/login`, { email, password });
  return res.data; // expects { token, user }
};

export interface MealItem {
  name: string;
  quantity: string;
  calories?: number;
  proteinG?: number;
  carbsG?: number;
  fatsG?: number;
}

export interface Meal {
  _id?: string;
  user?: string;
  date?: string;
  name: string;
  items: MealItem[];
  totalCalories?: number;
  notes?: string;
}

export const getMeals = async (): Promise<Meal[]> => {
  const res = await api.get("/meals");
  return res.data;
};

export const getMealById = async (id: string): Promise<Meal> => {
  const res = await api.get(`/meals/${id}`);
  return res.data;
};

export const createMeal = async (meal: Meal): Promise<Meal> => {
  const res = await api.post("/meals", meal);
  return res.data;
};

export const updateMeal = async (id: string, meal: Meal): Promise<Meal> => {
  const res = await api.put(`/meals/${id}`, meal);
  return res.data;
};

export const deleteMeal = async (id: string) => {
  await api.delete(`/meals/${id}`);
};

export const searchMealSuggestions = async (
  query: string,
  calories?: number,
  diet?: string
) => {
  const res = await api.get("/meals/suggestions", {
    params: { q: query, calories, diet },
  });
  return res.data;
};

export const getSuggestionById = async (id: string) => {
  const res = await api.get(`/meals/suggestions/${id}`);
  return res.data;
};

export interface Goal {
  _id?: string;
  user?: string;
  type: "weight" | "bodyfat" | "strength" | "endurance" | "custom";
  targetValue: number;
  startValue?: number;
  unit: string;
  startDate?: string;
  targetDate?: string;
  completed?: boolean;
}

export const getGoals = async (): Promise<Goal[]> => {
  const res = await api.get("/goals");
  return res.data;
};

export const createGoal = async (goal: Goal): Promise<Goal> => {
  const res = await api.post("/goals", goal);
  return res.data;
};

export const updateGoal = async (id: string, goal: Goal): Promise<Goal> => {
  const res = await api.put(`/goals/${id}`, goal);
  return res.data;
};

export const deleteGoal = async (id: string) => {
  await api.delete(`/goals/${id}`);
};

export interface Progress {
  _id?: string;
  user?: string;
  date?: string;
  weightKg?: number;
  bodyFatPercent?: number;
  notes?: string;
}

export const getProgress = async (): Promise<Progress[]> => {
  const res = await api.get("/progress");
  return res.data;
};

export const createProgress = async (progress: Progress): Promise<Progress> => {
  const res = await api.post("/progress", progress);
  return res.data;
};

export const updateProgress = async (
  id: string,
  progress: Progress
): Promise<Progress> => {
  const res = await api.put(`/progress/${id}`, progress);
  return res.data;
};

export const deleteProgress = async (id: string) => {
  await api.delete(`/progress/${id}`);
};
export const sendToFitnessBot = async (userId: string, message: string) => {
  const res = await api.post("/fitness-bot", { userId, message }); // if backend is /api, adjust baseURL
  return res.data; // { reply }
};
