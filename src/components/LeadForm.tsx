import React, { useState } from "react";
import { CheckCircle2, Send, Sparkles, Phone, Mail, MapPin, User, Briefcase, FileText } from "lucide-react";

interface LeadFormProps {
  onSuccess?: () => void;
  presetMessage?: string;
}

export default function LeadForm({ onSuccess, presetMessage = "" }: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    profession: "Student",
    message: presetMessage || "I would like to book a free Digital Marketing Demo Class and receive the course syllabus."
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [supabaseFeedback, setSupabaseFeedback] = useState<{
    saved: boolean;
    error?: string;
  } | null>(null);

  const professions = [
    "Student",
    "Job Seeker",
    "Freelancer",
    "Small Business Owner",
    "Entrepreneur",
    "Marketing Professional",
    "Content Creator",
    "Other"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    // Simple robust clientside checks
    if (!formData.name.trim()) {
      setErrorMsg("Please enter your name.");
      setIsSubmitting(false);
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorMsg("Please enter a valid phone number (at least 8 digits).");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit form.");
      }

      setSubmitSuccess(true);
      if (data.success) {
        setSupabaseFeedback({
          saved: data.savedToSupabase,
          error: data.supabaseError
        });
      } else {
        setSupabaseFeedback(null);
      }
      if (onSuccess) {
        onSuccess();
      }

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        profession: "Student",
        message: "I would like to book a free Digital Marketing Demo Class and receive the course syllabus."
      });
    } catch (error: any) {
      console.error("Form submit error:", error);
      setErrorMsg(error.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-sophisticated-card border border-gray-200/60 dark:border-white/5 rounded-2xl shadow-xl overflow-hidden glassmorphism transition-all duration-300">
      <div className="p-1 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-400" />
      
      <div className="p-6 sm:p-8">
        <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 mb-2">
          <Sparkles className="h-5 w-5 text-purple-500 animate-spin" style={{ animationDuration: "3s" }} />
          <span className="text-xs font-bold uppercase tracking-widest bg-blue-50 dark:bg-sophisticated-bg border border-blue-500/10 px-2.5 py-1 rounded-full">
            Next Batch Enrolling Now
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
          Ready to Become a Digital Marketing Expert?
        </h3>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-6 font-light">
          Join the next physical & online batch today. Fill out your details below to secure a callback.
        </p>

        {/* Success State */}
        {submitSuccess ? (
          <div className="text-center py-10 space-y-4">
            <div className="inline-flex items-center justify-center p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-full mb-2">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Inquiry Successfully Received!</h4>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed font-light">
              We have booked your slot. A Digital Career Counselor will reach out to you within **24 hours** via phone or WhatsApp. Look out for a call!
            </p>

            {supabaseFeedback && !supabaseFeedback.saved && (
              <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-500/20 text-amber-800 dark:text-amber-300 rounded-xl text-left text-xs space-y-1.5 max-w-md mx-auto">
                <span className="font-bold block flex items-center gap-1 text-amber-700 dark:text-amber-400">⚠️ Supabase Configuration Issue</span>
                <p className="font-light">The lead form was submitted successfully (saved in local backup), but failed to sync to your Supabase tables. Error message:</p>
                {supabaseFeedback.error ? (
                  <div className="font-mono text-red-600 dark:text-red-400 bg-red-500/5 p-1.5 rounded border border-red-500/10 text-[11px] overflow-x-auto whitespace-pre-wrap leading-normal">
                    {supabaseFeedback.error}
                  </div>
                ) : (
                  <div className="font-mono text-amber-700 dark:text-amber-400 bg-amber-500/5 p-1.5 rounded border border-amber-500/10 text-[11px]">
                    Database connection or table structure not initialized.
                  </div>
                )}
                {supabaseFeedback.error?.toLowerCase().includes("row-level security") || supabaseFeedback.error?.toLowerCase().includes("policy") ? (
                  <div className="mt-2 p-2.5 bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/10 dark:border-blue-500/20 rounded-lg text-[11px] space-y-1 text-blue-800 dark:text-blue-300">
                    <span className="font-bold block text-blue-700 dark:text-blue-400">💡 How to Fix this Row-Level Security (RLS) Error:</span>
                    <p className="leading-relaxed opacity-90 font-light">
                      Your <code>leads</code> table exists, but Supabase Row-Level Security (RLS) is blocking submissions. To fix this:
                    </p>
                    <ol className="list-decimal list-inside space-y-1 ml-1 mt-1 font-light text-gray-700 dark:text-slate-300 leading-normal">
                      <li>Go to the <strong className="font-semibold text-blue-600 dark:text-blue-400">Admin Panel</strong> at the top of this website.</li>
                      <li>Copy the SQL script shown there.</li>
                      <li>Paste and run it inside your <strong className="font-semibold">Supabase SQL Editor</strong> to disable RLS, which will instantly enable public form submissions!</li>
                    </ol>
                  </div>
                ) : (
                  <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-1">Please check the <strong>Admin Panel</strong> at the top of the website to run the SQL script to create your <code>leads</code> table and disable Row Level Security (RLS).</p>
                )}
              </div>
            )}

            {supabaseFeedback && supabaseFeedback.saved && (
              <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 rounded-xl text-left text-xs max-w-md mx-auto">
                <span className="font-bold block flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">✨ Saved to your Supabase Table!</span>
                <p className="font-light mt-0.5 opacity-90">Lead has been successfully written directly into your live <code className="font-mono font-semibold bg-emerald-500/10 px-1 py-0.5 rounded">leads</code> table.</p>
              </div>
            )}
            <button
              onClick={() => setSubmitSuccess(false)}
              className="mt-4 px-5 py-2 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-white/5 rounded-xl hover:bg-blue-50 dark:hover:bg-sophisticated-bg transition-all cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs rounded-xl flex items-center space-x-2 border border-red-100 dark:border-red-900/30">
                <span className="font-semibold">Error:</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Name Input */}
            <div>
              <label htmlFor="lead-name" className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">Full Name *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-slate-500">
                  <User className="h-4.5 w-4.5" />
                </div>
                <input
                  id="lead-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
                />
              </div>
            </div>

            {/* Email and Phone Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-email" className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">Email Address *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-slate-500">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <input
                    id="lead-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-phone" className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">Phone Number *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-slate-500">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <input
                    id="lead-phone"
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* City and Profession Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-city" className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">City</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-slate-500">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <input
                    id="lead-city"
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Mumbai"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-profession" className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">Current Profession</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-slate-500">
                    <Briefcase className="h-4.5 w-4.5" />
                  </div>
                  <select
                    id="lead-profession"
                    name="profession"
                    value={formData.profession}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-700 dark:text-slate-200 appearance-none"
                  >
                    {professions.map((prof) => (
                      <option key={prof} value={prof} className="text-gray-800 dark:text-slate-200 bg-white dark:bg-sophisticated-card">
                        {prof}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Custom Message / Request */}
            <div>
              <label htmlFor="lead-message" className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">Your Message / Career Goals</label>
              <div className="relative">
                <div className="absolute top-3 left-3 text-gray-400 dark:text-slate-500 pointer-events-none">
                  <FileText className="h-4.5 w-4.5" />
                </div>
                <textarea
                  id="lead-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="I would like to..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white resize-none"
                />
              </div>
            </div>

            {/* Submission Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 sm:py-3.5 rounded-xl font-bold text-white transition-all duration-200 shadow-md cursor-pointer ${
                isSubmitting
                  ? "bg-gray-400 dark:bg-slate-800 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-lg hover:shadow-blue-500/25 active:scale-[0.98]"
              }`}
            >
              <span className="flex items-center justify-center space-x-2">
                <span>{isSubmitting ? "Submitting Application..." : "Book Free Demo Class"}</span>
                <Send className="h-4 w-4 animate-bounce" />
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
