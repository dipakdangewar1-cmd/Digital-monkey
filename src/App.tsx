import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import AboutCourse from "./components/AboutCourse";
import WhyChooseUs from "./components/WhyChooseUs";
import CurriculumOverview from "./components/CurriculumOverview";
import CurriculumDetail from "./components/CurriculumDetail";
import AIToolsGrid from "./components/AIToolsGrid";
import CareerOpportunities from "./components/CareerOpportunities";
import Testimonials from "./components/Testimonials";
import FAQSection from "./components/FAQSection";
import LeadForm from "./components/LeadForm";
import ContactSection from "./components/ContactSection";
import AdminPanel from "./components/AdminPanel";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";
import { Sparkles, Phone, MessageSquare, ArrowRight, ShieldCheck, Award } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [showStickyMobileCta, setShowStickyMobileCta] = useState<boolean>(true);

  // Sync dark mode state with document element class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Render the selected page view
  const renderPageContent = () => {
    switch (activeTab) {
      case "curriculum":
        return (
          <div className="animate-[fadeIn_0.3s_ease-out]">
            <CurriculumDetail />
            <div className="bg-gray-50/50 dark:bg-slate-950/20 py-12 border-t border-gray-100 dark:border-slate-800">
              <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
                <h3 className="text-xl font-bold text-gray-950 dark:text-white">Secure Your Scholarship Seat Today</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 font-light max-w-lg mx-auto">
                  Only 25 seats are allocated per batch for focused in-person coaching. Reserve your free demo class slot now.
                </p>
                <button
                  onClick={() => setActiveTab("apply")}
                  className="mt-2 px-6 py-3 font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md cursor-pointer text-sm"
                >
                  Book Free Demo Class Now
                </button>
              </div>
            </div>
          </div>
        );

      case "apply":
        return (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 animate-[fadeIn_0.3s_ease-out]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left explanation Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center space-x-1.5 bg-blue-50 dark:bg-slate-800/80 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-bold">
                  <Sparkles className="h-4.5 w-4.5 text-purple-500 animate-pulse" />
                  <span>Interactive Enrollment</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                  Take the Leap with Gravity
                </h2>

                <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-light">
                  Submit this formal query sheet. Our team of dynamic academic consultants will check your background and schedule your customized demo class call.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-gray-600 dark:text-slate-300">
                    <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                    <span>Authorized Industry-Recognized Credentials</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-gray-600 dark:text-slate-300">
                    <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0" />
                    <span>Interactive Slack & WhatsApp gravity channels</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-gray-600 dark:text-slate-300">
                    <ShieldCheck className="h-5 w-5 text-purple-500 shrink-0" />
                    <span>Real marketing budget spent on live campaigns</span>
                  </div>
                </div>

                {/* Micro badge indicator */}
                <div className="p-4 bg-gray-50 dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-xl flex items-center space-x-3">
                  <Award className="h-6 w-6 text-amber-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xs text-gray-950 dark:text-white">Scholarships Available</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Flexible installment schedules for deserving students and freelancers.</p>
                  </div>
                </div>
              </div>

              {/* High conversion Lead Form Column */}
              <div className="lg:col-span-7">
                <LeadForm />
              </div>

            </div>
          </div>
        );

      case "contact":
        return (
          <div className="animate-[fadeIn_0.3s_ease-out]">
            <ContactSection />
          </div>
        );

      case "admin":
        return (
          <div className="animate-[fadeIn_0.3s_ease-out]">
            <AdminPanel />
          </div>
        );

      case "home":
      default:
        return (
          <div className="space-y-0 animate-[fadeIn_0.3s_ease-out]">
            <HeroSection 
              onEnrollClick={() => setActiveTab("apply")} 
              onCurriculumClick={() => setActiveTab("curriculum")} 
            />
            <StatsSection />
            <AboutCourse onApplyClick={() => setActiveTab("apply")} />
            <WhyChooseUs />
            <CurriculumOverview onViewSyllabusClick={() => setActiveTab("curriculum")} />
            <AIToolsGrid />
            <CareerOpportunities />
            <Testimonials />
            <FAQSection />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/20 dark:bg-sophisticated-bg text-gray-900 dark:text-slate-200 flex flex-col transition-colors duration-200 relative overflow-hidden">
      
      {/* Background ambient light effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Upper Progress tracker Bar */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-400 shrink-0 z-10" />

      {/* Primary Sticky Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />

      {/* Main Content Router View */}
      <main className="flex-1">
        {renderPageContent()}
      </main>

      {/* Floating Interactive Chatbot widget */}
      <Chatbot />

      {/* Shared Footer block */}
      <Footer setActiveTab={setActiveTab} />

      {/* Sticky Call To Action on Mobile Layout */}
      {showStickyMobileCta && activeTab !== "apply" && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 border-t border-gray-200 dark:border-slate-800 p-3 sm:hidden backdrop-blur-md transition-colors duration-200">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest leading-none">
                Batch starts soon
              </span>
              <span className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mt-1">
                4-Month AI Course
              </span>
            </div>
            <button
              onClick={() => setActiveTab("apply")}
              className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:scale-105 active:scale-95 transition-all flex items-center space-x-1"
            >
              <span>Book Demo</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
