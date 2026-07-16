import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, HelpCircle, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          profession: "Contact Page Lead",
          city: "Contact Form"
        })
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Title */}
      <div className="text-center space-y-4 mb-12">
        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-sophisticated-card border border-blue-500/10 px-3.5 py-1 rounded-full">
          Reach Campus
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
          Let's Build Your Future
        </h2>
        <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-light max-w-2xl mx-auto leading-relaxed">
          Drop by our campus for a free consulting session, call our advisors directly, or send us an instant message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct Contacts & Maps */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Card: Campus Information */}
          <div className="bg-white dark:bg-sophisticated-card border border-gray-200/60 dark:border-white/5 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white border-b border-gray-50 dark:border-white/5 pb-3">
              Office Information
            </h3>
            
            <ul className="space-y-4 text-xs sm:text-sm text-gray-600 dark:text-slate-300 font-light">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-gray-950 dark:text-white">Main Headquarter</span>
                  <span>Suite 404, Gravity Hub, Sector 62, Tech City, IN 400103</span>
                </div>
              </li>

              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                <div>
                  <span className="font-semibold block text-gray-950 dark:text-white">Admissions Helpline</span>
                  <span>+91 98765 43210</span>
                </div>
              </li>

              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-purple-500 shrink-0" />
                <div>
                  <span className="font-semibold block text-gray-950 dark:text-white">Email Admissions</span>
                  <span>admissions@digitalmarketinggravity.com</span>
                </div>
              </li>

              <li className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-cyan-500 shrink-0" />
                <div>
                  <span className="font-semibold block text-gray-950 dark:text-white">Business Hours</span>
                  <span>Mon - Sun: 09:00 AM - 08:00 PM</span>
                </div>
              </li>
            </ul>

            {/* Quick WhatsApp Action Button */}
            <div className="pt-2">
              <a
                href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20book%20a%20free%20Demo%20Class%20at%20Digital%20Marketing%20Gravity."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center space-x-2 transition-all active:scale-95"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat Instantly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card: Embedded Map */}
          <div className="bg-white dark:bg-sophisticated-card border border-gray-200/60 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm h-64 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.796395353528!2d72.89965561501538!3d19.072836287087612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c627a20bcaa9%3A0x1203b011219a1bf0!2sSaki%20Naka%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1689269475000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map location of Digital Marketing Gravity"
            />
          </div>

        </div>

        {/* Right Column: Contact Inquiry Form */}
        <div className="lg:col-span-7 bg-white dark:bg-sophisticated-card border border-gray-200/60 dark:border-white/5 p-6 sm:p-8 rounded-2xl shadow-sm">
          <h3 className="font-bold text-lg sm:text-xl text-gray-950 dark:text-white mb-2 leading-tight">
            Send Us an Instant Inquiry
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 font-light mb-6">
            Got custom requests or corporate requirements? Drop your details below and we will send a brochure booklet.
          </p>

          {success ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 dark:text-white text-base">Message Received!</h4>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                Thank you for contacting us. One of our course representatives will call you shortly.
              </p>
              <button 
                onClick={() => setSuccess(false)}
                className="px-4 py-2 text-xs font-semibold border border-gray-200 dark:border-white/5 rounded-xl text-blue-600 dark:text-blue-400 hover:bg-gray-50 dark:hover:bg-sophisticated-bg cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-gray-750 dark:text-slate-350 uppercase tracking-wider mb-1.5">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-750 dark:text-slate-350 uppercase tracking-wider mb-1.5">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-750 dark:text-slate-350 uppercase tracking-wider mb-1.5">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-750 dark:text-slate-350 uppercase tracking-wider mb-1.5">How can we help you? *</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your doubts, corporate queries, or schedules here..."
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3.5 rounded-xl text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer ${
                  isSubmitting
                    ? "bg-gray-400 dark:bg-slate-800 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]"
                }`}
              >
                <span className="flex items-center justify-center space-x-1.5">
                  <span>{isSubmitting ? "Sending Inquiry..." : "Submit Inquiry"}</span>
                  <Send className="h-4 w-4" />
                </span>
              </button>

            </form>
          )}
        </div>

      </div>

    </div>
  );
}
