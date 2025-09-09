import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ChatbotWidget from "../pages/ChatBot";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white">
      <Navbar />
      <main className="flex-1 p-6">
        <Outlet />
      </main>
      <ChatbotWidget />
    </div>
  );
}
