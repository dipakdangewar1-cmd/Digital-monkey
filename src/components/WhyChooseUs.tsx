import React from "react";
import { Sparkles, Laptop, Cpu, Layers, HelpCircle, ArrowRight, Radio, Search, Users, Shield, MessageCircle, BarChart, Settings, PenTool, ExternalLink } from "lucide-react";

export default function WhyChooseUs() {
  const cards = [
    {
      title: "Learn by Doing",
      desc: "Zero dry lectures. Build dynamic live staging directories, configure SMTP routes, and launch active campaigns.",
      icon: <Laptop className="h-5 w-5 text-blue-500" />
    },
    {
      title: "AI Powered Marketing",
      desc: "Supercharge your output. Master generative content writing, smart video cloning, and workflow scripts.",
      icon: <Cpu className="h-5 w-5 text-purple-500" />
    },
    {
      title: "Industry Updated Curriculum",
      desc: "Always aligned with the latest trends. Updated in 2026 for next-generation platforms.",
      icon: <Layers className="h-5 w-5 text-cyan-500" />
    },
    {
      title: "Live Website Projects",
      desc: "Launch actual self-hosted WordPress databases, custom plugins, and responsive page builders.",
      icon: <ExternalLink className="h-5 w-5 text-indigo-500" />
    },
    {
      title: "SEO + GEO Mastery",
      desc: "Dominate both standard Google page rankings and new AI query search engines (Perplexity, SGE).",
      icon: <Search className="h-5 w-5 text-emerald-500" />
    },
    {
      title: "Google Search & Performance",
      desc: "Master exact keyword match groupings, responsive visual ads, bid structures, and Quality Score mechanics.",
      icon: <Radio className="h-5 w-5 text-sky-500" />
    },
    {
      title: "Meta Ads Retargeting",
      desc: "Deploy Facebook & Instagram Conversions API, advanced tracking pixels, and lookalike audience setups.",
      icon: <Users className="h-5 w-5 text-pink-500" />
    },
    {
      title: "Content Marketing Engine",
      desc: "Structure high-converting PAS & AIDA content models, training Claude to write customized corporate newsletters.",
      icon: <PenTool className="h-5 w-5 text-orange-500" />
    },
    {
      title: "Social Media Automation",
      desc: "Understand CTR retention strategies, setting up auto-comment triggers with ManyChat direct integration.",
      icon: <MessageCircle className="h-5 w-5 text-yellow-500" />
    },
    {
      title: "Email & WhatsApp Marketing",
      desc: "Deploy high-yield broadcast campaigns and automated welcome newsletters using official WhatsApp API gateways.",
      icon: <Radio className="h-5 w-5 text-red-500" />
    },
    {
      title: "Analytics & GTM Tracking",
      desc: "Integrate Google Tag Manager triggers, GA4 customized reports, and client-facing Looker Studio sheets.",
      icon: <BarChart className="h-5 w-5 text-indigo-500" />
    },
    {
      title: "AI Workflows & Zapier",
      desc: "Formulate automated cross-app triggers saving leads to Google Sheets, sending automated slack notifications.",
      icon: <Settings className="h-5 w-5 text-violet-500" />
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-transparent border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1 bg-purple-50 dark:bg-sophisticated-card border border-purple-500/10 px-3 py-1 rounded-full text-xs font-bold text-purple-700 dark:text-purple-300 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-blue-500 animate-pulse" />
            <span>Core Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Why Choose Digital Marketing Gravity?
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light leading-relaxed">
            We are not a theory academy. We teach a lethal stack of modern marketing tactics combined with next-gen automated intelligence.
          </p>
        </div>

        {/* Bento/Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="p-6 bg-gray-50/50 dark:bg-sophisticated-card/40 border border-gray-100/60 dark:border-white/5 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-500/20 hover:scale-[1.02] transition-all duration-200 flex flex-col justify-between backdrop-blur-md"
            >
              <div>
                <div className="p-3 bg-white dark:bg-sophisticated-bg rounded-xl inline-block mb-4 border border-gray-100 dark:border-white/5 shadow-sm">
                  {card.icon}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-light">
                  {card.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100/50 dark:border-white/5 mt-4 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                <span>Subject Expertise</span>
                <span className="text-blue-600 dark:text-blue-400 flex items-center space-x-0.5">
                  <span>Learn more</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
