import React from "react";
import { Compass, Layout, Send, Award, ArrowRight, BookOpen, Clock, Layers } from "lucide-react";

interface CurriculumOverviewProps {
  onViewSyllabusClick: () => void;
}

export default function CurriculumOverview({ onViewSyllabusClick }: CurriculumOverviewProps) {
  const months = [
    {
      month: "Month 1",
      subtitle: "Foundation & Infrastructure",
      desc: "Lay down professional marketing baselines. Build dynamic websites and learn modern SEO structures.",
      icon: <Compass className="h-6 w-6 text-white" />,
      color: "from-blue-600 to-indigo-600",
      topics: ["Digital Marketing Basics", "WordPress Website Setup", "On-Page SEO Fundamentals", "Keyword Metrics & Spytools"]
    },
    {
      month: "Month 2",
      subtitle: "Organic Traffic & Copywriting",
      desc: "Formulate organic reach systems. Code Generative Engine Optimization models and scale social media footprints.",
      icon: <Layout className="h-6 w-6 text-white" />,
      color: "from-purple-600 to-pink-600",
      topics: ["Technical Crawling & Audits", "GEO (Generative Engine SEO)", "Content PAS Storytelling", "YouTube & LinkedIn Authority"]
    },
    {
      month: "Month 3",
      subtitle: "Performance & Growth Ads",
      desc: "Unleash paid customer acquisition channels. Set up pixel trackers and automate client emails.",
      icon: <Send className="h-6 w-6 text-white" />,
      color: "from-cyan-500 to-blue-500",
      topics: ["Google Search & Bids", "Meta Conversions API & Pixel", "Email Marketing Funnels", "Shopify Store CRO"]
    },
    {
      month: "Month 4",
      subtitle: "Automation, Freelance & Capstone",
      desc: "Consolidate your knowledge. Automate workflows via low-code zaps and secure your freelance bids.",
      icon: <Award className="h-6 w-6 text-white" />,
      color: "from-emerald-500 to-teal-500",
      topics: ["Google Analytics 4 & GTM", "No-code Zapier/Make Automation", "Freelancing Bid Proposal", "Capstone Client Pitch"]
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50/50 dark:bg-sophisticated-bg/10 border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-sophisticated-card border border-blue-500/10 px-3.5 py-1 rounded-full">
            Course Map
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            How You Build Your Career in 4 Months
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light leading-relaxed">
            Our timeline is crafted as a logical ladder. Each month stacks directly onto the last, turning you from a complete beginner into an automated Growth Engineer.
          </p>
        </div>

        {/* Timeline visualization */}
        <div className="relative border-l-2 border-gray-200 dark:border-white/5 ml-4 sm:ml-6 lg:ml-8 space-y-12">
          {months.map((m, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-12 group">
              
              {/* Timeline marker orb */}
              <div className={`absolute -left-[17px] sm:-left-[21px] top-0 p-2 sm:p-2.5 bg-gradient-to-r ${m.color} rounded-2xl shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform duration-200 z-10`}>
                {m.icon}
              </div>

              {/* Month Card */}
              <div className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      {m.month}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      {m.subtitle}
                    </h3>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-gray-400">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-3.5 w-3.5 text-gray-400" />
                      <span>4 Weeks duration</span>
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center space-x-1">
                      <Layers className="h-3.5 w-3.5 text-gray-400" />
                      <span>Syllabus Verified</span>
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-light mb-6">
                  {m.desc}
                </p>

                {/* Sub-topics list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {m.topics.map((top, tIdx) => (
                    <div 
                      key={tIdx}
                      className="p-3 bg-gray-50 dark:bg-sophisticated-bg/40 rounded-xl border border-gray-100/50 dark:border-white/5 flex items-center space-x-2.5"
                    >
                      <BookOpen className="h-4 w-4 text-blue-500 shrink-0" />
                      <span className="text-xs font-medium text-gray-700 dark:text-slate-300 leading-tight">
                        {top}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Syllabus CTA trigger */}
        <div className="text-center mt-12">
          <button
            onClick={onViewSyllabusClick}
            className="inline-flex items-center space-x-1.5 px-6 py-3 bg-blue-50 dark:bg-sophisticated-card text-blue-600 dark:text-blue-400 font-bold rounded-xl text-sm hover:bg-blue-100 dark:hover:bg-slate-800 transition-all border border-blue-500/10 cursor-pointer"
          >
            <span>View Complete Week 1 to 16 Syllabus</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
