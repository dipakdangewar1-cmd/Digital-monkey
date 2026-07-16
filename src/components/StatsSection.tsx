import React from "react";
import { STATISTICS } from "../data";
import { Sparkles } from "lucide-react";

export default function StatsSection() {
  return (
    <section className="py-12 bg-transparent dark:bg-sophisticated-bg/20 border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {STATISTICS.map((stat, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-gray-50/50 dark:bg-sophisticated-card/30 border border-gray-100/60 dark:border-white/5 text-center hover:shadow-lg hover:border-blue-500/20 hover:scale-[1.03] hover:-translate-y-1 transition-all duration-200 cursor-default group backdrop-blur-md"
            >
              <span className="block text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-200">
                {stat.value}
              </span>
              <span className="block text-xs sm:text-sm font-semibold text-gray-500 dark:text-slate-400 mt-2 tracking-wide">
                {stat.label}
              </span>
              
              {/* Subtle line indicator */}
              <div className="w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mt-3 opacity-30 group-hover:w-16 transition-all duration-200" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
