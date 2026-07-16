import React from "react";
import { Star, MessageSquare, Quote, Sparkles } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rohan Deshmukh",
      role: "Freelance SEO Consultant",
      text: "Before gravity, I was getting $5 assignments on Fiverr. Learning how to integrate Claude AI into content audits let me secure two remote US clients paying $1,800/month. The 16-week timeline was intense but completely life-changing!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
      project: "Live SEO Audit Project"
    },
    {
      name: "Priya Sharma",
      role: "Performance Marketer at TechVibe",
      text: "The Meta Ads modules are world-class. Actually setting up custom events, Conversions API, and retargeting triggers helped me pass three agency interviews easily. Having actual portfolio campaigns on GitHub gave me immediate authority.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
      project: "Meta Conversions API Build"
    },
    {
      name: "Amit Patel",
      role: "E-commerce Store Owner",
      text: "I was struggling with high customer acquisition costs on my apparel store. The WhatsApp comment-to-DM ManyChat automation I built in Month 3 dropped my advertising costs by 45%. Highly recommend this program for business owners!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
      project: "ManyChat Broadcast Sprint"
    },
    {
      name: "Anjali Mehta",
      role: "Content Strategist & Creator",
      text: "I loved learning how to write custom system prompts and create digital spokespeople. Being able to scale my newsletter and short videos in CapCut AI saved me over 25 hours a week. A must-join for any creator.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
      project: "AI Voice-Avatar Newsletter"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-transparent border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-sophisticated-card border border-blue-500/10 px-3.5 py-1 rounded-full">
            Alumni Success
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Hear From Our Gravity Graduates
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light leading-relaxed">
            Over 1,200 students, business owners, and remote workers have scaled their marketing game with us. Here is what they say:
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="bg-gray-50/50 dark:bg-sophisticated-card/40 border border-gray-100/50 dark:border-white/5 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between relative group backdrop-blur-md"
            >
              {/* Quote visual overlay */}
              <Quote className="absolute top-4 right-4 h-8 w-8 text-blue-500/5 pointer-events-none group-hover:scale-110 transition-transform" />

              <div className="space-y-4">
                {/* 5 Star rating */}
                <div className="flex space-x-1">
                  {[...Array(rev.rating)].map((_, rIdx) => (
                    <Star key={rIdx} className="h-4 w-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 leading-relaxed font-light italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author profile */}
              <div className="pt-6 border-t border-gray-100 dark:border-white/5 mt-6 flex items-center space-x-3.5">
                <img 
                  src={rev.avatar} 
                  alt={rev.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/5 object-cover" 
                />
                <div>
                  <span className="block font-bold text-xs sm:text-sm text-gray-900 dark:text-white leading-tight">
                    {rev.name}
                  </span>
                  <span className="block text-[10px] text-gray-400 dark:text-slate-400 leading-none mt-1">
                    {rev.role}
                  </span>
                  <span className="inline-block text-[9px] bg-blue-50 dark:bg-sophisticated-bg text-blue-600 dark:text-blue-400 font-semibold px-1.5 py-0.5 rounded mt-2 uppercase tracking-wide border border-blue-500/10">
                    {rev.project}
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
