import React from "react";
import { Award, Mail, Phone, MapPin, Youtube, Linkedin, Twitter, Instagram, ArrowUp } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-sophisticated-card text-slate-300 border-t border-white/5 transition-colors duration-200">
      {/* Upper footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => { setActiveTab("home"); scrollToTop(); }}>
              <div className="p-2 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg text-white">
                <Award className="h-5 w-5" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Digital Marketing Gravity
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              We empower students, freelancers, and professionals to command high-paying careers by combining traditional digital marketing with advanced AI capabilities.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-sophisticated-bg border border-white/5 hover:bg-blue-600 rounded-lg hover:text-white transition-all duration-200" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-sophisticated-bg border border-white/5 hover:bg-red-600 rounded-lg hover:text-white transition-all duration-200" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-sophisticated-bg border border-white/5 hover:bg-pink-600 rounded-lg hover:text-white transition-all duration-200" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-sophisticated-bg border border-white/5 hover:bg-sky-500 rounded-lg hover:text-white transition-all duration-200" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Quick Navigation</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <button onClick={() => { setActiveTab("home"); scrollToTop(); }} className="hover:text-blue-400 hover:underline transition-all">Home Dashboard</button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("curriculum"); scrollToTop(); }} className="hover:text-blue-400 hover:underline transition-all">16-Week Curriculum</button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("apply"); scrollToTop(); }} className="hover:text-blue-400 hover:underline transition-all">Apply & Schedule Demo</button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("contact"); scrollToTop(); }} className="hover:text-blue-400 hover:underline transition-all">Reach Our Campus</button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("admin"); scrollToTop(); }} className="hover:text-blue-400 hover:underline transition-all">Leads (Admin Area)</button>
              </li>
            </ul>
          </div>

          {/* Key Topics */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Course Modules</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>WordPress & Visual Page CRO</li>
              <li>SEO (On-Page, Off-Page & Technical)</li>
              <li>GEO (Generative Engine Optimization)</li>
              <li>Google & Meta Ads Performance</li>
              <li>AI Copywriting, Voice & Video</li>
              <li>No-Code Automation & Freelance</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Get in Touch</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>Suite 404, Gravity Hub, Sector 62, Tech City, IN 400103</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-purple-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-cyan-500 shrink-0" />
                <span>admissions@digitalmarketinggravity.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom bar */}
      <div className="border-t border-white/5 bg-sophisticated-bg/80 py-6 text-center text-xs text-slate-500 font-light">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Digital Marketing Gravity. All Rights Reserved.</span>
          <div className="flex space-x-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span>&bull;</span>
            <button onClick={scrollToTop} className="flex items-center space-x-1 hover:text-white transition-all">
              <span>Back to Top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
