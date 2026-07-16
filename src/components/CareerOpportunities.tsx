import React from "react";
import { CAREER_OPPORTUNITIES } from "../data";
import { Sparkles, TrendingUp, DollarSign, Award, Briefcase } from "lucide-react";

export default function CareerOpportunities() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50/50 dark:bg-sophisticated-bg/10 border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest bg-purple-50 dark:bg-sophisticated-card border border-purple-500/10 px-3.5 py-1 rounded-full">
            Career Paths
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Launch Into High-Demand Job Roles
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light leading-relaxed">
            The digital skills you acquire translate directly into specialized, highly paid career directions. Here is what you can claim upon graduation:
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAREER_OPPORTUNITIES.map((opp, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-500/20 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Badge title */}
                <div className="flex justify-between items-center">
                  <span className="font-bold text-base sm:text-lg text-gray-950 dark:text-white leading-tight tracking-tight">
                    {opp.role}
                  </span>
                  <div className="p-2 bg-blue-50 dark:bg-sophisticated-bg border border-blue-500/10 rounded-lg text-blue-600 dark:text-blue-400 shrink-0">
                    <Briefcase className="h-4.5 w-4.5" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-light">
                  {opp.desc}
                </p>
              </div>

              <div className="pt-5 border-t border-gray-100 dark:border-white/5 mt-5 space-y-3">
                {/* Salary estimate */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Avg Starting Salary</span>
                  <span className="font-bold text-gray-950 dark:text-white flex items-center text-sm">
                    <DollarSign className="h-4 w-4 text-emerald-500 -mr-0.5" />
                    <span>{opp.salary}</span>
                  </span>
                </div>

                {/* Market demand */}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Market Demand</span>
                  <span className={`font-semibold px-2 py-0.5 rounded-full text-[10px] ${
                    opp.demand === "Critical" || opp.demand === "Very High"
                      ? "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400"
                      : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400"
                  }`}>
                    {opp.demand}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
