import React from "react";
import { Sparkles, Trophy, BookOpen, ShieldCheck, Zap, Globe, Compass, GraduationCap } from "lucide-react";

interface AboutCourseProps {
  onApplyClick: () => void;
}

export default function AboutCourse({ onApplyClick }: AboutCourseProps) {
  const highlightCards = [
    {
      icon: <GraduationCap className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: "No Experience Required",
      desc: "Our syllabus starts with absolute core foundations. Ideal for students, freelancers, and transitioners."
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />,
      title: "AI Integrated Curriculum",
      desc: "Work with 40+ dynamic generative models to write code, design banners, clone voices, and automate workflows."
    },
    {
      icon: <Globe className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />,
      title: "Latest 2026 Strategies",
      desc: "Master Generative Engine Optimization (GEO) in search algorithms like Perplexity, ChatGPT, and SGE."
    },
    {
      icon: <BookOpen className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "Hands-on Assignments",
      desc: "Complete 100+ small-scale exercises with constructive grading and personalized advice."
    },
    {
      icon: <Trophy className="h-6 w-6 text-amber-500" />,
      title: "Portfolio Building",
      desc: "Graduate with an active physical repository of live campaign reports, websites, and automation zaps."
    },
    {
      icon: <Compass className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: "Freelancing Guidance",
      desc: "Build professional Fiverr and Upwork credentials, bid on global projects, and close premium contracts."
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-transparent to-gray-50/40 dark:to-sophisticated-bg/20 border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center space-x-1.5 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-sophisticated-card px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-500/10">
              <Sparkles className="h-3.5 w-3.5 text-purple-500" />
              <span>Program Blueprint</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              A Practical, Project-Based Academy Built for the Future
            </h2>
            
            <p className="text-sm sm:text-base text-gray-500 dark:text-slate-300 font-light leading-relaxed">
              **Digital Marketing Gravity** is a training institute created to bypass dry academic theory. We believe digital marketing is a physical trade: you only master it by running live website configurations, spending mock budgets, analyzing real Analytics dashboards, and launching automated trigger workflows.
            </p>
            
            <p className="text-sm sm:text-base text-gray-500 dark:text-slate-300 font-light leading-relaxed">
              Whether you are a college graduate seeking your first placement, a business owner looking to multiply inbound conversions, or a remote freelancer establishing global clients, our 4-Month intensive prepares you to compete at the highest level using **cutting-edge Artificial Intelligence**.
            </p>

            <div className="pt-4">
              <button
                onClick={onApplyClick}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all text-sm cursor-pointer hover:shadow-lg active:scale-95"
              >
                Learn More & Book Callback
              </button>
            </div>
          </div>

          {/* Right Visual Box */}
          <div className="lg:col-span-6">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
              
              {/* Background abstract circles */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-cyan-300/10 rounded-full blur-xl pointer-events-none" />

              <div className="relative space-y-6">
                <span className="inline-block bg-white/15 backdrop-blur-md px-3.5 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider border border-white/10">
                  Dual Program Advantage
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  Why traditional marketing skills are no longer enough in 2026
                </h3>

                <p className="text-sm text-blue-100 font-light leading-relaxed">
                  Competitors are writing 1,000 blog posts overnight, recording localized product videos in seconds, and triggering complex messaging funnels automatically. In 2026, companies do not hire marketers who operate manually. They hire **Growth Engineers** who can orchestrate dozens of AI systems.
                </p>

                <div className="p-4 bg-white/10 rounded-2xl border border-white/10 flex items-start space-x-3">
                  <ShieldCheck className="h-6 w-6 text-cyan-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">Full Placement Support</h4>
                    <p className="text-xs text-blue-100 font-light mt-1">
                      Our commitment extends beyond final exams. Benefit from structured portfolio audits, mock HR assessments, LinkedIn optimization modules, and interview invites.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Highlight cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlightCards.map((card, index) => (
            <div
              key={index}
              className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="p-3 bg-gray-50 dark:bg-sophisticated-bg rounded-xl inline-block mb-4 border border-gray-100 dark:border-white/5">
                {card.icon}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 font-light leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
