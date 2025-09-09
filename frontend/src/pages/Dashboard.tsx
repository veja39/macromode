import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFire,
  FaDrumstickBite,
  FaTint,
  FaClock,
  FaDumbbell,
  FaMedal,
  FaChartLine,
} from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [dailyProgress, setDailyProgress] = useState(78);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      label: "Calories Burned",
      value: "2,847",
      target: "3,200",
      progress: 89,
      color: "from-orange-500 to-red-500",
      icon: <FaFire className="text-2xl" />,
    },
    {
      label: "Protein Intake",
      value: "124g",
      target: "150g",
      progress: 83,
      color: "from-blue-500 to-purple-500",
      icon: <FaDrumstickBite className="text-2xl" />,
    },
    {
      label: "Water Consumed",
      value: "6.2L",
      target: "8L",
      progress: 78,
      color: "from-cyan-500 to-blue-500",
      icon: <FaTint className="text-2xl" />,
    },
    {
      label: "Active Minutes",
      value: "85",
      target: "120",
      progress: 71,
      color: "from-green-500 to-emerald-500",
      icon: <FaClock className="text-2xl" />,
    },
  ];

  const recentWorkouts = [
    {
      name: "Beast Mode Chest",
      duration: "45 min",
      calories: 420,
      intensity: "High",
      icon: <FaDumbbell className="text-2xl" />,
    },
    {
      name: "Leg Day Destroyer",
      duration: "60 min",
      calories: 580,
      intensity: "Extreme",
      icon: <FaDumbbell className="text-2xl" />,
    },
    {
      name: "Core Annihilator",
      duration: "30 min",
      calories: 280,
      intensity: "Medium",
      icon: <FaDumbbell className="text-2xl" />,
    },
  ];

  const achievements = [
    {
      title: "Streak Master",
      desc: "7 days workout streak!",
      new: true,
      icon: <FaMedal className="text-xl" />,
    },
    {
      title: "Protein King",
      desc: "Hit protein goals 5 days straight",
      new: false,
      icon: <FaMedal className="text-xl" />,
    },
    {
      title: "Hydration Hero",
      desc: "Drank 8L water daily",
      new: true,
      icon: <FaMedal className="text-xl" />,
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="relative bg-gradient-to-r from-slate-800/80 to-gray-800/80 backdrop-blur-xl rounded-3xl p-8 border border-orange-500/20 overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-white">
              Welcome Back, Warrior!
            </h1>
            <p className="text-gray-400 text-lg mt-2">
              Ready to crush today's goals?
            </p>
            <div className="text-orange-400 font-bold mt-2">
              {currentTime.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              •{" "}
              {currentTime.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>

          {/* Daily Progress Circle */}
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <svg
                className="w-24 h-24 transform -rotate-90"
                viewBox="0 0 100 100"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#374151"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${dailyProgress * 2.51} 251`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient
                    id="gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-black text-white">
                  {dailyProgress}%
                </span>
              </div>
            </div>
            <div className="text-sm text-gray-400 font-medium uppercase tracking-wide">
              Daily Progress
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-slate-800/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              {stat.icon}
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300 font-medium">{stat.label}</span>
                <span className="text-orange-400 font-bold">
                  {stat.progress}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${stat.color} transition-all duration-1000`}
                  style={{ width: `${stat.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Workouts */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-white">Recent Workouts</h2>
            <button
              className="text-orange-400 hover:text-orange-300 font-bold text-sm uppercase tracking-wide transition-colors"
              onClick={() => navigate("/workouts")}
            >
              View All
            </button>
          </div>

          <div className="space-y-4">
            {recentWorkouts.map((workout, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-900/50 rounded-xl border border-gray-700"
              >
                <div className="flex items-center gap-4">
                  {workout.icon}
                  <div>
                    <h3 className="text-white font-bold text-lg">
                      {workout.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{workout.duration}</span>
                      <span>{workout.calories} cal</span>
                    </div>
                  </div>
                </div>
                <div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                    workout.intensity === "Extreme"
                      ? "bg-red-500/20 text-red-400"
                      : workout.intensity === "High"
                      ? "bg-orange-500/20 text-orange-400"
                      : "bg-green-500/20 text-green-400"
                  }`}
                >
                  {workout.intensity}
                </div>
              </div>
            ))}
          </div>

          <button
            className="w-full mt-6 bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-xl font-bold uppercase tracking-wide"
            onClick={() => navigate("/workouts/add")}
          >
            Start New Workout
          </button>
        </div>

        {/* Achievements & Quick Actions */}
        <div className="space-y-6">
          {/* Achievements */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl p-6">
            <h2 className="text-xl font-black text-white mb-6">
              Recent Achievements
            </h2>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg border border-gray-700"
                >
                  {achievement.icon}
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-sm">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-400 text-xs">{achievement.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions (keep as before) */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-orange-500/20 rounded-2xl p-6">
            <h2 className="text-xl font-black text-white mb-6">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                className="bg-gray-900/50 hover:bg-orange-500/10 border border-gray-700 hover:border-orange-500/30 rounded-lg p-4 transition-all duration-300 group"
                onClick={() => navigate("/progress")}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                  <FaChartLine />
                </div>
                <div className="text-white font-bold text-sm">
                  View Progress
                </div>
              </button>

              <button
                className="bg-gray-900/50 hover:bg-orange-500/10 border border-gray-700 hover:border-orange-500/30 rounded-lg p-4 transition-all duration-300 group"
                onClick={() => navigate("/meals/add")}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                  <FaDrumstickBite />
                </div>
                <div className="text-white font-bold text-sm">Log Meal</div>
              </button>

              <button
                className="bg-gray-900/50 hover:bg-orange-500/10 border border-gray-700 hover:border-orange-500/30 rounded-lg p-4 transition-all duration-300 group"
                onClick={() => navigate("/goals/add")}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                  <FaChartLine />
                </div>
                <div className="text-white font-bold text-sm">Set Goals</div>
              </button>

              <button
                className="bg-gray-900/50 hover:bg-orange-500/10 border border-gray-700 hover:border-orange-500/30 rounded-lg p-4 transition-all duration-300 group"
                onClick={() => navigate("/workouts/add")}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                  <FaDumbbell />
                </div>
                <div className="text-white font-bold text-sm">
                  Quick Workout
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
