import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaDumbbell,
  FaBullseye,
  FaChartLine,
  FaUtensils,
  FaTachometerAlt,
  FaSignOutAlt,
  FaSignInAlt,
  FaBars,
  FaTimes,
  FaFire,
} from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
    { to: "/meals", label: "Nutrition", icon: <FaUtensils /> },
    { to: "/goals", label: "Goals", icon: <FaBullseye /> },
    { to: "/workouts", label: "Workouts", icon: <FaDumbbell /> },
    { to: "/progress", label: "Progress", icon: <FaChartLine /> },
  ];

  return (
    <nav className="relative bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 border-b-2 border-orange-500/30 shadow-2xl sticky top-0 z-50">
      {/* Animated background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,107,0,0.02)_50%,transparent_75%)] bg-[length:20px_20px] animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/dashboard"
          className="group flex items-center gap-3 text-2xl font-black tracking-tight"
        >
          <div className="relative">
            <FaFire className="text-orange-500 text-3xl group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute -inset-1 bg-orange-500/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <span className="bg-gradient-to-r from-white via-orange-100 to-orange-200 bg-clip-text text-transparent group-hover:from-orange-300 group-hover:to-white transition-all duration-300">
            MacroMode
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-2 items-center">
          {navLinks.map((link, index) => (
            <Link
              key={link.to}
              to={link.to}
              className="group relative flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-gray-300 hover:text-white transition-all duration-300 rounded-lg hover:bg-orange-500/10 border border-transparent hover:border-orange-500/20"
            >
              <span className="text-orange-400 group-hover:text-orange-300 group-hover:scale-110 transition-all duration-300">
                {link.icon}
              </span>
              <span className="tracking-wide uppercase">{link.label}</span>

              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 group-hover:w-full transition-all duration-300"></div>
            </Link>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="hidden lg:flex">
          {user ? (
            <button
              onClick={logout}
              className="group relative flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 rounded-xl font-bold text-sm tracking-wide uppercase shadow-lg hover:shadow-red-500/25 transition-all duration-300 border border-red-500/30 hover:border-red-400/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-400/0 to-red-400/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
              <FaSignOutAlt className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
              <span className="relative z-10">Logout</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="group relative flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-6 py-3 rounded-xl font-bold text-sm tracking-wide uppercase shadow-lg hover:shadow-orange-500/25 transition-all duration-300 border border-orange-500/30 hover:border-orange-400/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 to-orange-400/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
              <FaSignInAlt className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
              <span className="relative z-10">Login</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden relative p-2 text-white hover:text-orange-400 transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="absolute inset-0 bg-orange-500/10 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
          {isOpen ? (
            <FaTimes size={24} className="relative z-10" />
          ) : (
            <FaBars size={24} className="relative z-10" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-gradient-to-br from-slate-900 to-gray-900 border-t border-orange-500/20 shadow-2xl backdrop-blur-lg">
          <div className="px-6 py-6 space-y-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-center gap-4 p-4 text-gray-300 hover:text-white hover:bg-orange-500/10 rounded-xl transition-all duration-300 border border-transparent hover:border-orange-500/20"
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-orange-400 text-xl group-hover:text-orange-300 group-hover:scale-110 transition-all duration-300">
                  {link.icon}
                </span>
                <span className="font-bold tracking-wide uppercase text-sm">
                  {link.label}
                </span>
              </Link>
            ))}

            <div className="pt-4 mt-4 border-t border-orange-500/20">
              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-4 rounded-xl font-bold text-sm tracking-wide uppercase shadow-lg hover:shadow-red-500/25 transition-all duration-300 border border-red-500/30 hover:border-red-400/50 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-400/0 to-red-400/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
                  <FaSignOutAlt className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  <span className="relative z-10">Logout</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-6 py-4 rounded-xl font-bold text-sm tracking-wide uppercase shadow-lg hover:shadow-orange-500/25 transition-all duration-300 border border-orange-500/30 hover:border-orange-400/50 overflow-hidden"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 to-orange-400/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
                  <FaSignInAlt className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  <span className="relative z-10">Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
