import React, { useState } from "react";
import { Sparkles, CheckCircle, Play, Download, BarChart2, TrendingUp, Users, Eye, Target, Zap } from "lucide-react";

interface HeroSectionProps {
  onEnrollClick: () => void;
  onCurriculumClick: () => void;
}

export default function HeroSection({ onEnrollClick, onCurriculumClick }: HeroSectionProps) {
  // Simulated marketing dashboard state
  const [activeMetric, setActiveMetric] = useState<"seo" | "meta" | "google" | "ai">("seo");

  const campaignMetrics = {
    seo: {
      ctr: "6.8%",
      leads: "1,420",
      roas: "4.2x",
      chartHeight: [40, 65, 55, 80, 95, 100],
      channels: ["Generative Search", "Perplexity GEO", "Blog Clusters"],
      badgeColor: "bg-emerald-500",
      description: "Organic traffic audit results using RankMath & Claude AI"
    },
    meta: {
      ctr: "4.5%",
      leads: "2,840",
      roas: "5.6x",
      chartHeight: [30, 45, 75, 60, 85, 90],
      channels: ["Instagram Reels", "ManyChat Funnel", "Facebook Video LAL"],
      badgeColor: "bg-pink-500",
      description: "Pixel optimization and Lookalike conversions"
    },
    google: {
      ctr: "9.2%",
      leads: "1,980",
      roas: "6.1x",
      chartHeight: [50, 40, 60, 70, 90, 100],
      channels: ["Search Responsive", "Performance Max", "Retargeting Display"],
      badgeColor: "bg-blue-500",
      description: "CPC keywords with maximized Quality Score"
    },
    ai: {
      ctr: "12.4%",
      leads: "4,120",
      roas: "8.4x",
      chartHeight: [60, 75, 85, 95, 90, 100],
      channels: ["HeyGen Voice Bot", "Zapier Lead Sync", "Make Automation"],
      badgeColor: "bg-purple-500",
      description: "AI Voice & Auto-Nurturing email marketing pipelines"
    }
  };

  const selected = campaignMetrics[activeMetric];

  const badges = [
    "AI Powered Curriculum",
    "16+ Live Projects",
    "Industry Ready Certification",
    "Lifetime Community Support",
    "100% Placement Assistance"
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-transparent via-sophisticated-bg/30 to-transparent py-14 sm:py-20 lg:py-24 border-b border-gray-100 dark:border-white/5">
      {/* Background visual graphics */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline and Badges */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Promo Tagline banner */}
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Master Digital Marketing with AI &bull; Learn by Doing
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
              Become a Job-Ready{" "}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Digital Marketer
              </span>{" "}
              in Just 4 Months
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-gray-500 dark:text-slate-300 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Master SEO, Google Ads, Meta Ads, AI Marketing, Content Creation, Social Media, Analytics, Email Marketing, WordPress, Automation and Freelancing through real-world projects.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onEnrollClick}
                className="w-full sm:w-auto px-8 py-4 font-bold rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Enroll Now</span>
                <TrendingUp className="h-4.5 w-4.5" />
              </button>

              <button
                onClick={onCurriculumClick}
                className="w-full sm:w-auto px-8 py-4 font-semibold rounded-xl text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-slate-850 hover:text-gray-900 dark:hover:text-white active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer bg-white/40 dark:bg-sophisticated-card/40"
              >
                <Download className="h-4.5 w-4.5" />
                <span>Download Curriculum</span>
              </button>
            </div>

            {/* Checklist Badges */}
            <div className="pt-4 border-t border-gray-100 dark:border-white/5">
              <p className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-3.5 text-center lg:text-left">
                Why Thousands Choose Us
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-3">
                {badges.map((b) => (
                  <div key={b} className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600 dark:text-slate-300 font-semibold bg-gray-50 dark:bg-sophisticated-card/50 border border-gray-200/50 dark:border-white/5 px-3 py-1.5 rounded-lg">
                    <span className="text-blue-500 dark:text-blue-400">✔</span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic interactive marketing dashboard */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white dark:bg-sophisticated-card border border-gray-200/60 dark:border-white/5 rounded-2xl shadow-2xl p-5 relative overflow-hidden glassmorphism">
              
              {/* Card Header */}
              <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-white/5">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${selected.badgeColor} animate-pulse`} />
                  <span className="font-bold text-xs uppercase tracking-wider text-gray-700 dark:text-slate-300">
                    Live Campaign Simulator
                  </span>
                </div>
                <div className="px-2.5 py-1 bg-gray-100 dark:bg-sophisticated-bg rounded-lg text-[10px] font-mono text-gray-500">
                  REF_2026_ACTIVE
                </div>
              </div>

              {/* Metric Selector Tabs */}
              <div className="grid grid-cols-4 gap-1.5 my-4">
                {(["seo", "meta", "google", "ai"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveMetric(t)}
                    className={`py-2 text-[10px] sm:text-xs font-bold rounded-lg uppercase tracking-wider border transition-all ${
                      activeMetric === t
                        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10"
                        : "bg-gray-50 dark:bg-sophisticated-bg border-gray-200/50 dark:border-white/5 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {t === "seo" ? "SEO" : t === "meta" ? "Meta" : t === "google" ? "Google" : "AI Tech"}
                  </button>
                ))}
              </div>

              {/* Primary Stats Display */}
              <div className="grid grid-cols-3 gap-3 bg-gray-50 dark:bg-sophisticated-bg/60 p-3.5 rounded-xl border border-gray-100 dark:border-white/5 mb-4">
                <div className="text-center">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-widest font-semibold">CTR</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">{selected.ctr}</span>
                </div>
                <div className="text-center border-x border-gray-200 dark:border-white/5">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Leads</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">{selected.leads}</span>
                </div>
                <div className="text-center">
                  <span className="block text-[10px] text-gray-400 uppercase tracking-widest font-semibold">ROAS</span>
                  <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{selected.roas}</span>
                </div>
              </div>

              {/* Campaign channels tag list */}
              <div className="space-y-1.5 mb-4">
                <span className="block text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Active Channels</span>
                <div className="flex flex-wrap gap-1.5">
                  {selected.channels.map((chan) => (
                    <span 
                      key={chan}
                      className="px-2.5 py-1 bg-white dark:bg-sophisticated-bg text-[10px] text-gray-600 dark:text-slate-300 rounded-lg border border-gray-100 dark:border-white/5 font-medium"
                    >
                      {chan}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sparkline column graph */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] text-gray-400">
                  <span>Weekly Conversion Growth</span>
                  <span>100% Real-time simulation</span>
                </div>
                <div className="h-24 bg-gray-50 dark:bg-sophisticated-bg/40 rounded-xl p-3.5 flex items-end justify-between gap-1 border border-gray-100 dark:border-white/5">
                  {selected.chartHeight.map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                      {/* Hover tooltip */}
                      <div className="absolute bottom-full mb-1 bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                        {h}% Yield
                      </div>
                      <div 
                        style={{ height: `${h}%` }}
                        className="w-full bg-gradient-to-t from-blue-600 to-purple-500 rounded-t-sm group-hover:from-cyan-400 group-hover:to-blue-500 transition-all duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Explanation caption text */}
              <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-3 flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 text-amber-500" />
                <span>{selected.description}</span>
              </p>

            </div>

            {/* Glowing orb accent */}
            <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-cyan-400/20 rounded-full blur-xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
