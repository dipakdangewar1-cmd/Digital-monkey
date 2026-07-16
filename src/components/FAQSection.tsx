import React, { useState } from "react";
import { FAQ_LIST } from "../data";
import { ChevronDown, ChevronUp, Search, MessageSquare, HelpCircle, Star } from "lucide-react";

export default function FAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "General", "Curriculum", "AI & Tools", "Career & Placement"];

  // Filter FAQs based on active category and text search
  const filteredFAQs = FAQ_LIST.filter((faq) => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-transparent border-b border-gray-100 dark:border-white/5 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-sophisticated-card border border-blue-500/10 px-3.5 py-1 rounded-full">
            Inquiries
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
            Exhaustive, professional answers to your doubts. Use the search bar or category chips to filter through all 20 questions.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="space-y-4 mb-10 bg-gray-50/50 dark:bg-sophisticated-card/40 p-5 rounded-2xl border border-gray-100/60 dark:border-white/5 backdrop-blur-md">
          {/* Keyword Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search through all 20 frequently asked questions..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-sophisticated-bg text-gray-850 dark:text-white shadow-sm"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setExpandedIndex(null); }}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                    : "bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-850"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions List */}
        {filteredFAQs.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-200 dark:border-white/5 rounded-2xl">
            <p className="text-gray-400 dark:text-slate-600 font-medium">No questions match your query</p>
            <p className="text-xs text-gray-500 mt-1">Try modifying your search text or switching the active category tag.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFAQs.map((faq, idx) => {
              const isExpanded = expandedIndex === idx;
              return (
                <div 
                  key={idx}
                  className={`border rounded-xl overflow-hidden transition-all duration-150 ${
                    isExpanded 
                      ? "border-blue-500/40 dark:border-blue-500/30 bg-blue-50/10 dark:bg-sophisticated-bg/10" 
                      : "border-gray-200/60 dark:border-white/5 bg-white dark:bg-sophisticated-card hover:border-gray-300 dark:hover:border-white/10"
                  }`}
                >
                  {/* Trigger Header */}
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 font-semibold text-xs sm:text-sm text-gray-900 dark:text-white cursor-pointer hover:bg-gray-50/40 dark:hover:bg-white/5 transition-colors"
                  >
                    <span className="leading-snug">{faq.question}</span>
                    <div className="shrink-0 p-1 text-gray-400 border border-gray-100 dark:border-white/5 rounded-lg">
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </div>
                  </button>

                  {/* Answer description */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-500 dark:text-slate-300 font-light leading-relaxed border-t border-gray-50 dark:border-white/5 bg-gray-50/10 dark:bg-sophisticated-bg/30">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
