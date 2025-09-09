import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Meals from "./pages/Meals";
import Workouts from "./pages/Workouts";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MealForm from "./pages/MealForm";
import WorkoutForm from "./pages/WorkoutForm";
import GoalsPage from "./pages/Goals";
import GoalForm from "./pages/GoalForm";
import ProgressPage from "./pages/Progress";
import ProgressForm from "./pages/ProgressForm";
import ChatBot from "./pages/ChatBot";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="meals" element={<Meals />} />
        <Route path="/meals/add" element={<MealForm />} />
        <Route path="workouts" element={<Workouts />} />
        <Route path="/workouts/add" element={<WorkoutForm />} />
        <Route path="/goals" element={<GoalsPage />} />
        <Route path="/goals/add" element={<GoalForm />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/progress/add" element={<ProgressForm />} />
        <Route path="/chatbot" element={<ChatBot />} />
        {/* <Route path="/fitness-bot" element={<FitnessBot />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
