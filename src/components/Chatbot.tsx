import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, MessageCircle, AlertCircle, Bot } from "lucide-react";
import { Message } from "../types";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial_1",
      sender: "bot",
      text: "Hi there! I'm Aditya, your AI Career Counselor at **Digital Marketing Gravity**.",
      timestamp: new Date()
    },
    {
      id: "initial_2",
      sender: "bot",
      text: "Are you looking to build a high-paying marketing career, start freelancing, or scale your own business using AI in 2026?",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  // Handle subtle welcome notification bounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setHasNewNotification(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    setHasNewNotification(false);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: "user_" + Date.now(),
      sender: "user",
      text: text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      const botMessage: Message = {
        id: "bot_" + Date.now(),
        sender: "bot",
        text: data.reply,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      const errorMessage: Message = {
        id: "err_" + Date.now(),
        sender: "bot",
        text: "I apologize, our counseling server is experiencing high traffic. Did you know our 4-Month program starts soon? You can leave your details in the Apply page to receive an instant Callback with a free syllabus booklet!",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  const quickQuestions = [
    "What is the fee structure?",
    "What AI tools are taught?",
    "Is there a placement guarantee?",
    "What is GEO (Generative Engine Optimization)?"
  ];

  // Markdown-like bold formatting for chatbot text
  const formatMessageText = (text: string) => {
    // Replace double asterisks with bold tags
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} className="font-bold text-gray-900 dark:text-white">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Dynamic Popover bubble notification when chatbot is closed */}
      {!isOpen && hasNewNotification && (
        <div 
          onClick={handleOpenToggle}
          className="mb-3 max-w-xs p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 cursor-pointer relative animate-bounce flex items-center space-x-2.5 border border-white/20"
        >
          <Sparkles className="h-4 w-4 shrink-0 text-cyan-300" />
          <div>
            <p className="font-semibold">Chat with Aditya AI</p>
            <p className="opacity-90">Got questions? Ask about our 16-Week program!</p>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); setHasNewNotification(false); }}
            className="p-1 hover:bg-white/20 rounded-md shrink-0"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Main Chat window */}
      {isOpen && (
        <div className="w-[350px] sm:w-[400px] h-[500px] sm:h-[550px] bg-white dark:bg-sophisticated-card border border-gray-200/60 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 glassmorphism mb-4 backdrop-blur-xl">
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white flex justify-between items-center shadow-md">
            <div className="flex items-center space-x-2.5">
              <div className="relative">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border border-white/10">
                  <Bot className="h-5 w-5 text-cyan-200" />
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white dark:border-sophisticated-card rounded-full animate-ping" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-sophisticated-card rounded-full" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Aditya AI Counselor</h4>
                <p className="text-[10px] text-blue-100 flex items-center space-x-1">
                  <span>Admissions & Sales</span>
                  <span>&bull;</span>
                  <span className="text-emerald-300">Online & Active</span>
                </p>
              </div>
            </div>
            <button 
              onClick={handleOpenToggle}
              className="p-1.5 hover:bg-white/15 rounded-lg text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gray-50/50 dark:bg-sophisticated-bg/40">
            {messages.map((m) => (
              <div 
                key={m.id}
                className={`flex items-start gap-2.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender === "bot" && (
                  <div className="w-7 h-7 bg-blue-100 dark:bg-sophisticated-card border border-white/5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                )}
                <div className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                  m.sender === "user" 
                    ? "bg-blue-600 text-white rounded-tr-none" 
                    : "bg-white dark:bg-sophisticated-bg text-gray-700 dark:text-slate-200 border border-gray-100 dark:border-white/5 rounded-tl-none shadow-sm"
                }`}>
                  <p className="whitespace-pre-line">{formatMessageText(m.text)}</p>
                  <span className={`block text-[9px] mt-1.5 ${m.sender === "user" ? "text-blue-200 text-right" : "text-gray-400"}`}>
                    {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start gap-2.5 justify-start">
                <div className="w-7 h-7 bg-blue-100 dark:bg-sophisticated-card border border-white/5 rounded-full flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="bg-white dark:bg-sophisticated-bg border border-gray-100 dark:border-white/5 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick reply tags */}
          <div className="px-4 py-2 border-t border-gray-100 dark:border-white/5 bg-white dark:bg-sophisticated-card flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 py-2.5">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleQuickQuestion(q)}
                className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:text-white hover:bg-blue-600 dark:hover:bg-blue-500 border border-blue-200 dark:border-white/10 hover:border-blue-600 rounded-full px-3 py-1 whitespace-nowrap transition-all duration-150 shrink-0 bg-blue-50/50 dark:bg-sophisticated-bg/50 cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Input form */}
          <form onSubmit={handleFormSubmit} className="p-3 border-t border-gray-200/60 dark:border-white/5 bg-white dark:bg-sophisticated-card flex gap-2 shrink-0">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message here..."
              className="flex-1 border border-gray-200 dark:border-white/10 rounded-xl px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                inputText.trim() && !isLoading
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-md hover:scale-105 cursor-pointer"
                  : "bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-600 cursor-not-allowed"
              }`}
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating launcher button */}
      <button
        onClick={handleOpenToggle}
        className={`w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 ${
          isOpen ? "rotate-90 bg-slate-800 dark:bg-slate-700" : ""
        }`}
        aria-label="Open sales chatbot"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
