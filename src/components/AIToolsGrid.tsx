import React, { useState } from "react";
import { AI_TOOLS } from "../data";
import { Sparkles, Brain, Code, Video, Sliders, Layout, Percent, Activity } from "lucide-react";

export default function AIToolsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Core AI", "Design", "Video", "Audio", "Automation", "Ads", "Analytics", "Web", "SEO"];

  const filteredTools = activeCategory === "All" 
    ? AI_TOOLS 
    : AI_TOOLS.filter((t) => t.category === activeCategory);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Core AI": return <Brain className="h-4 w-4 text-purple-500" />;
      case "Design": return <Sparkles className="h-4 w-4 text-pink-500" />;
      case "Video": return <Video className="h-4 w-4 text-red-500" />;
      case "Automation": return <Sliders className="h-4 w-4 text-amber-500" />;
      case "Ads": return <Percent className="h-4 w-4 text-blue-500" />;
      case "Analytics": return <Activity className="h-4 w-4 text-cyan-500" />;
      default: return <Code className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-transparent border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-sophisticated-card border border-blue-500/10 px-3.5 py-1 rounded-full">
            Modern Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            AI Tools & Platforms Covered
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light leading-relaxed">
            We don't teach manual marketing. You will master 40+ leading platforms to execute, automate, and analyze campaigns at lightning speed.
          </p>
        </div>

        {/* Filter categories tabs */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-10 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                  : "bg-gray-100 dark:bg-sophisticated-card text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-800 border dark:border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredTools.map((tool) => (
            <div
              key={tool.name}
              className="p-5 bg-gray-50/60 dark:bg-sophisticated-card/40 border border-gray-100/50 dark:border-white/5 rounded-xl shadow-sm hover:shadow-md hover:border-blue-500/10 hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-md"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="font-extrabold text-base text-gray-900 dark:text-white tracking-tight">
                  {tool.name}
                </span>
                <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 bg-white dark:bg-sophisticated-bg text-[10px] text-gray-400 dark:text-slate-400 border border-gray-100 dark:border-white/5 rounded-md font-semibold uppercase tracking-wider">
                  {getCategoryIcon(tool.category)}
                  <span>{tool.category}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 font-light leading-normal">
                {tool.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
