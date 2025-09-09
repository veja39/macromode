// frontend/src/components/Chatbot.jsx
import { useState, useRef, useEffect } from "react";
import { FiMessageCircle, FiX, FiSend, FiZap } from "react-icons/fi";
import { FaDumbbell, FaBullseye, FaChartLine } from "react-icons/fa";
import { sendToFitnessBot } from "../services/auth";

export default function FitnessChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey there, I'm FitBot — your AI fitness coach. Ask me anything about workouts, nutrition, or tracking and I'll help!",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // get userId from localStorage (set on login by your auth context)
  const getUserId = () => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return null;
      const user = JSON.parse(raw);
      return user._id || user.id || null;
    } catch {
      return null;
    }
  };

  const addMessage = (msg) =>
    setMessages((prev) => {
      return [...prev, { ...msg, timestamp: msg.timestamp || Date.now() }];
    });

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input.trim();

    // push user message
    addMessage({ role: "user", content: text });
    setInput("");
    setLoading(true);
    setIsTyping(true);

    // get user id
    const userId = getUserId();
    if (!userId) {
      // no user logged in
      addMessage({
        role: "assistant",
        content:
          "Please log in to get personalized recommendations. This chat can still answer general questions.",
      });
      setLoading(false);
      setIsTyping(false);
      return;
    }

    try {
      const { reply } = await sendToFitnessBot(userId, text);
      // small delay improves UX
      setTimeout(() => {
        addMessage({ role: "assistant", content: reply });
        setLoading(false);
        setIsTyping(false);
      }, 300); // tweak if desired
    } catch (err) {
      console.error("Fitness bot error:", err);
      addMessage({
        role: "assistant",
        content:
          "Sorry — I couldn't reach the coach right now. Try again in a moment.",
      });
      setLoading(false);
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickPrompts = [
    {
      icon: <FaDumbbell className="w-4 h-4" />,
      text: "Workout routine",
      color: "bg-orange-500",
    },
    {
      icon: <FaBullseye className="w-4 h-4" />,
      text: "Nutrition tips",
      color: "bg-green-500",
    },
    {
      icon: <FaChartLine className="w-4 h-4" />,
      text: "Progress tracking",
      color: "bg-blue-500",
    },
  ];

  return (
    <>
      {/* FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen((s) => !s)}
          className={`relative group bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-label="Open fitness chat"
        >
          {!isOpen && (
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-red-500 animate-pulse opacity-60"></div>
          )}
          <div className="relative z-10">
            {isOpen ? <FiX size={24} /> : <FiMessageCircle size={24} />}
          </div>
          {!isOpen && messages.length > 1 && (
            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold animate-bounce">
              !
            </div>
          )}
        </button>
      </div>

      {/* Chat window */}
      <div
        className={`fixed bottom-24 right-6 w-96 max-w-[95vw] h-[520px] bg-white/95 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden transform transition-all duration-300 z-40 ${
          isOpen
            ? "scale-100 opacity-100"
            : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <FiZap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg">FitBot AI</h3>
              <p className="text-sm text-white/80">
                Personalized fitness guidance
              </p>
            </div>
            <div className="ml-auto">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Messages area */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto h-[340px] bg-gradient-to-b from-gray-50 to-white">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl shadow-sm ${
                  m.role === "user"
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                    : "bg-white border border-gray-200 text-gray-800"
                }`}
              >
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {m.content}
                </div>
                <div
                  className={`text-xs mt-1 opacity-70 ${
                    m.role === "user" ? "text-white/70" : "text-gray-500"
                  }`}
                >
                  {new Date(m.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          ))}

          {/* typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 p-3 rounded-2xl shadow-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" />
                  <div
                    className="w-2 h-2 bg-red-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <div
                    className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompts (only when having just welcome message) */}
        {messages.length === 1 && (
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-600 mb-2">Quick start:</p>
            <div className="flex gap-2">
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setInput(p.text)}
                  className={`flex items-center gap-1 px-3 py-1 ${p.color} text-white text-xs rounded-full`}
                >
                  {p.icon} {p.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* input */}
        <div className="p-4 bg-white border-t border-gray-100">
          <div className="flex gap-2 bg-gray-100 rounded-full p-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about workouts, nutrition, goals..."
              className="flex-1 bg-transparent outline-none px-3 text-sm text-gray-800 placeholder-gray-400"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="bg-gradient-to-r from-orange-500 to-red-500 disabled:opacity-50 text-white p-2 rounded-full"
            >
              <FiSend size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
