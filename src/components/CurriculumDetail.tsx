import React, { useState } from "react";
import { CURRICULUM_WEEKS } from "../data";
import { CurriculumWeek } from "../types";
import { 
  Compass, Layers, Layout, Cpu, MapPin, FileText, Youtube, Instagram, 
  Search, Share2, Mail, ShoppingBag, BarChart3, Users, Zap, Award,
  ChevronDown, ChevronUp, Clock, BookOpen, PenTool, CheckSquare, Sparkles, Star
} from "lucide-react";

// Dynamically resolve Lucide Icon based on data string name
function resolveWeekIcon(name: string) {
  const props = { className: "h-5 w-5" };
  switch (name) {
    case "Compass": return <Compass {...props} />;
    case "Layers": return <Layers {...props} />;
    case "Layout": return <Layout {...props} />;
    case "Cpu": return <Cpu {...props} />;
    case "MapPin": return <MapPin {...props} />;
    case "FileText": return <FileText {...props} />;
    case "Youtube": return <Youtube {...props} />;
    case "Instagram": return <Instagram {...props} />;
    case "Search": return <Search {...props} />;
    case "Share2": return <Share2 {...props} />;
    case "Mail": return <Mail {...props} />;
    case "ShoppingBag": return <ShoppingBag {...props} />;
    case "BarChart3": return <BarChart3 {...props} />;
    case "Users": return <Users {...props} />;
    case "Zap": return <Zap {...props} />;
    case "Award": return <Award {...props} />;
    default: return <BookOpen {...props} />;
  }
}

export default function CurriculumDetail() {
  // Store which weeks are currently expanded. Default expand the first 3 weeks.
  const [expandedWeeks, setExpandedWeeks] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true
  });

  const toggleWeek = (weekNumber: number) => {
    setExpandedWeeks((prev) => ({
      ...prev,
      [weekNumber]: !prev[weekNumber]
    }));
  };

  const expandAllWeeks = () => {
    const allExpanded: Record<number, boolean> = {};
    CURRICULUM_WEEKS.forEach((w) => {
      allExpanded[w.weekNumber] = true;
    });
    setExpandedWeeks(allExpanded);
  };

  const collapseAllWeeks = () => {
    setExpandedWeeks({});
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Page Title Header */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-sophisticated-card px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-700 dark:text-blue-400 border border-blue-500/10">
          <Star className="h-4 w-4 text-purple-500 fill-purple-500 animate-spin" style={{ animationDuration: "6s" }} />
          <span>Full 16-Week Syllabus</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
          Complete Week-by-Week Roadmap
        </h2>
        <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
          Click any week to expand and view the curriculum goals, software tools, practical homework assignments, and weekend milestones.
        </p>

        {/* Global Expand/Collapse controls */}
        <div className="flex justify-center space-x-3 pt-3">
          <button
            onClick={expandAllWeeks}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-gray-100 dark:bg-sophisticated-card text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-800 border dark:border-white/5 transition-colors cursor-pointer"
          >
            Expand All Weeks
          </button>
          <button
            onClick={collapseAllWeeks}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-gray-100 dark:bg-sophisticated-card text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-800 border dark:border-white/5 transition-colors cursor-pointer"
          >
            Collapse All Weeks
          </button>
        </div>
      </div>

      {/* Accordion container list */}
      <div className="space-y-4">
        {CURRICULUM_WEEKS.map((week) => {
          const isOpen = !!expandedWeeks[week.weekNumber];
          
          return (
            <div 
              key={week.weekNumber}
              className={`bg-white dark:bg-sophisticated-card border rounded-2xl overflow-hidden shadow-sm transition-all duration-200 ${
                isOpen 
                  ? "border-blue-500/50 dark:border-blue-500/40 shadow-md shadow-blue-500/5" 
                  : "border-gray-200/60 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10"
              }`}
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleWeek(week.weekNumber)}
                className="w-full px-5 py-4.5 sm:px-6 sm:py-5 flex items-center justify-between text-left gap-4 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  {/* Visual index badge with icon */}
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    isOpen 
                      ? "bg-blue-600 text-white" 
                      : "bg-gray-100 dark:bg-sophisticated-bg text-gray-600 dark:text-slate-300"
                  }`}>
                    {resolveWeekIcon(week.iconName)}
                  </div>
                  <div>
                    <span className="block text-[10px] sm:text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                      Week {week.weekNumber} &bull; {week.estimatedDuration}
                    </span>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 dark:text-white leading-snug">
                      {week.title}
                    </h3>
                  </div>
                </div>

                <div className="shrink-0 p-1.5 rounded-lg border border-gray-100 dark:border-white/5 text-gray-400">
                  {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
              </button>

              {/* Collapsible Content */}
              {isOpen && (
                <div className="px-5 pb-6 pt-2 sm:px-8 sm:pb-8 border-t border-gray-100 dark:border-white/5 space-y-6 bg-gray-50/20 dark:bg-sophisticated-bg/30">
                  
                  {/* Section: Learning objectives */}
                  <div className="space-y-2.5">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 flex items-center space-x-1.5">
                      <BookOpen className="h-4 w-4" />
                      <span>Learning Objectives</span>
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {week.learningObjectives.map((obj, idx) => (
                        <li key={idx} className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 flex items-start space-x-2">
                          <span className="text-blue-500 font-bold shrink-0 mt-0.5">&bull;</span>
                          <span className="font-light leading-relaxed">{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Section: Software & AI tools covered */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 flex items-center space-x-1.5">
                      <Zap className="h-4 w-4 text-amber-500" />
                      <span>Software & AI Tools Mastered</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {week.tools.map((tool) => (
                        <span 
                          key={tool}
                          className="px-2.5 py-1 bg-blue-50 dark:bg-sophisticated-bg text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-lg border border-blue-100/50 dark:border-white/5"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Section: Weekly Assignments */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 flex items-center space-x-1.5">
                      <CheckSquare className="h-4 w-4 text-emerald-500" />
                      <span>Practical Assignments</span>
                    </span>
                    <div className="space-y-1.5">
                      {week.assignments.map((asgn, idx) => (
                        <div key={idx} className="p-3 bg-white dark:bg-sophisticated-bg border border-gray-100 dark:border-white/5 rounded-xl text-xs sm:text-sm text-gray-600 dark:text-slate-300 flex items-center space-x-3 shadow-sm">
                          <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                            {idx + 1}
                          </div>
                          <span className="font-light">{asgn}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section: Live Project & Weekend Project Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    
                    {/* Live Campaign Project */}
                    <div className="p-4 bg-gradient-to-tr from-blue-50 to-indigo-50/50 dark:from-sophisticated-bg dark:to-sophisticated-card border border-blue-100/50 dark:border-white/5 rounded-xl">
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-1">
                        Live Campaign Project
                      </span>
                      {week.projects.map((proj, pIdx) => (
                        <p key={pIdx} className="text-xs sm:text-sm font-bold text-gray-800 dark:text-slate-200">
                          {proj}
                        </p>
                      ))}
                    </div>

                    {/* Weekend Sprint Project */}
                    <div className="p-4 bg-gradient-to-tr from-purple-50 to-pink-50/50 dark:from-sophisticated-bg dark:to-sophisticated-card border border-purple-100/50 dark:border-white/5 rounded-xl">
                      <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest block mb-1">
                        Weekend Presentation Project
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-gray-800 dark:text-slate-200">
                        {week.weekendProject}
                      </p>
                    </div>

                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
