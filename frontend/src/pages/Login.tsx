import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";
import {
  FaFire,
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaDumbbell,
  FaBolt,
  FaRocket,
} from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    general: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({ email: "", password: "", general: "" });

    try {
      const data = await login(email, password);
      // Save token and user in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard"); // redirect after login
    } catch (err: any) {
      setErrors({
        email: "",
        password: "",
        general:
          err.response?.data?.message || "Login failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Floating fitness icons */}
      <div className="absolute inset-0 pointer-events-none">
        <FaDumbbell className="absolute top-20 left-20 text-orange-500/20 text-4xl animate-bounce delay-300" />
        <FaBolt className="absolute top-40 right-32 text-red-500/20 text-3xl animate-bounce delay-700" />
        <FaRocket className="absolute bottom-32 left-32 text-orange-500/20 text-3xl animate-bounce delay-1000" />
        <FaFire className="absolute bottom-20 right-20 text-red-500/20 text-4xl animate-bounce delay-500" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Main login card */}
        <div className="bg-gradient-to-br from-slate-800/90 to-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-orange-500/20 overflow-hidden">
          {/* Header with glow effect */}
          <div className="relative px-8 py-8 text-center border-b border-orange-500/20">
            <div className="relative inline-block">
              <FaFire className="text-orange-500 text-6xl mx-auto mb-4 animate-pulse" />
              <div className="absolute -inset-2 bg-orange-500/20 rounded-full blur-xl"></div>
            </div>
            <h1 className="text-3xl font-black text-transparent bg-gradient-to-r from-white via-orange-100 to-orange-200 bg-clip-text mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-400 font-medium">
              Fuel your fitness journey
            </p>
          </div>

          {/* Form */}
          <div className="px-8 py-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email field */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaEnvelope className="text-orange-500 group-focus-within:text-orange-400 transition-colors" />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-orange-500 focus:bg-slate-700/70 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-500/20"
                    required
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-orange-500/5 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
                {errors.email && (
                  <p className="text-red-400 text-sm mt-2 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password field */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaLock className="text-orange-500 group-focus-within:text-orange-400 transition-colors" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-4 bg-slate-700/50 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-orange-500 focus:bg-slate-700/70 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-500/20"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-orange-500/5 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-sm mt-2 font-medium">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* General error */}
              {errors.general && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                  <p className="text-red-400 text-sm font-medium text-center">
                    {errors.general}
                  </p>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 disabled:from-gray-600 disabled:to-gray-700 text-white py-4 px-6 rounded-xl font-black text-lg tracking-wide uppercase shadow-xl hover:shadow-orange-500/25 disabled:shadow-none transition-all duration-300 border border-orange-500/30 hover:border-orange-400/50 disabled:border-gray-600/30 overflow-hidden transform hover:scale-[1.02] disabled:scale-100"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 to-orange-400/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>

                {loading ? (
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Logging In...</span>
                  </div>
                ) : (
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    <FaRocket className="group-hover:scale-110 transition-transform duration-300" />
                    <span>Power Up</span>
                  </div>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
              <p className="text-gray-400 text-sm">
                Don't have an account?{" "}
                <button className="text-orange-400 hover:text-orange-300 font-bold hover:underline transition-colors">
                  Sign up now
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom stats cards */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-4 text-center border border-orange-500/10">
            <div className="text-orange-400 text-2xl font-black">1M+</div>
            <div className="text-gray-400 text-xs font-medium">
              Active Users
            </div>
          </div>
          <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-4 text-center border border-orange-500/10">
            <div className="text-orange-400 text-2xl font-black">50K+</div>
            <div className="text-gray-400 text-xs font-medium">Workouts</div>
          </div>
          <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-4 text-center border border-orange-500/10">
            <div className="text-orange-400 text-2xl font-black">24/7</div>
            <div className="text-gray-400 text-xs font-medium">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}
