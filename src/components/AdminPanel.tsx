import React, { useState, useEffect } from "react";
import { Lead } from "../types";
import { Download, Search, Trash2, Filter, Mail, Phone, MapPin, Calendar, Briefcase, RefreshCw, Layers, Database, AlertTriangle, CheckCircle, Server } from "lucide-react";

export default function AdminPanel() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [professionFilter, setProfessionFilter] = useState("All");
  const [errorMsg, setErrorMsg] = useState("");

  // Supabase live integration state tracking
  const [supabaseConnected, setSupabaseConnected] = useState(false);
  const [fetchedFromSupabase, setFetchedFromSupabase] = useState(false);
  const [supabaseError, setSupabaseError] = useState("");
  const [supabaseProjectId, setSupabaseProjectId] = useState("your-project-id");
  const [sqlCopied, setSqlCopied] = useState(false);

  const fetchLeads = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch("/api/leads");
      if (!response.ok) {
        throw new Error("Failed to load leads from the server.");
      }
      const data = await response.json();
      setLeads(data.leads || []);
      setSupabaseConnected(data.supabaseConnected || false);
      setFetchedFromSupabase(data.fetchedFromSupabase || false);
      setSupabaseError(data.supabaseError || "");
      if (data.supabaseProjectId) {
        setSupabaseProjectId(data.supabaseProjectId);
      }
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "An error occurred while fetching leads.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleDeleteLead = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this lead? This action is irreversible.")) {
      return;
    }

    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Could not delete lead");
      }

      // Refresh list
      setLeads((prev) => prev.filter((l) => l.id !== id));
    } catch (error: any) {
      alert("Error: " + (error.message || "Failed to delete lead."));
    }
  };

  // Export leads to CSV file format
  const exportToCSV = () => {
    if (leads.length === 0) {
      alert("No leads available to export!");
      return;
    }

    // Define CSV columns
    const headers = ["ID", "Name", "Email", "Phone", "City", "Profession", "Message", "Submitted At"];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.email.replace(/"/g, '""')}"`,
      `"${l.phone.replace(/"/g, '""')}"`,
      `"${l.city.replace(/"/g, '""')}"`,
      `"${l.profession.replace(/"/g, '""')}"`,
      `"${l.message.replace(/"/g, '""')}"`,
      l.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Digital_Marketing_Gravity_Leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter & Search Logic
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery);

    const matchesFilter = professionFilter === "All" || lead.profession === professionFilter;

    return matchesSearch && matchesFilter;
  });

  const professionOptions = [
    "All",
    "Student",
    "Job Seeker",
    "Freelancer",
    "Small Business Owner",
    "Entrepreneur",
    "Marketing Professional",
    "Content Creator",
    "Other"
  ];

  // Helper to format date nicely
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return isoString;
    }
  };

  // Dynamic profession badge colors
  const getProfessionBadgeStyle = (prof: string) => {
    switch (prof) {
      case "Student":
        return "bg-blue-100 text-blue-800 dark:bg-sophisticated-bg dark:text-blue-300 dark:border dark:border-blue-500/10";
      case "Entrepreneur":
        return "bg-amber-100 text-amber-800 dark:bg-sophisticated-bg dark:text-amber-300 dark:border dark:border-amber-500/10";
      case "Freelancer":
        return "bg-emerald-100 text-emerald-800 dark:bg-sophisticated-bg dark:text-emerald-300 dark:border dark:border-emerald-500/10";
      case "Content Creator":
        return "bg-pink-100 text-pink-800 dark:bg-sophisticated-bg dark:text-pink-300 dark:border dark:border-pink-500/10";
      case "Small Business Owner":
        return "bg-purple-100 text-purple-800 dark:bg-sophisticated-bg dark:text-purple-300 dark:border dark:border-purple-500/10";
      case "Marketing Professional":
        return "bg-teal-100 text-teal-800 dark:bg-sophisticated-bg dark:text-teal-300 dark:border dark:border-teal-500/10";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-sophisticated-card dark:text-slate-300 dark:border dark:border-white/5";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Leads Management Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 font-light mt-1">
            Securely monitor course inquiries, download CSV logs, and filter candidates.
          </p>
        </div>

        <div className="flex gap-2.5 w-full md:w-auto">
          <button
            onClick={fetchLeads}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
            title="Refresh Leads"
          >
            <RefreshCw className={`h-4.5 w-4.5 ${isLoading ? "animate-spin" : ""}`} />
          </button>

          <button
            onClick={exportToCSV}
            disabled={leads.length === 0}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white flex items-center justify-center space-x-1.5 transition-all w-full md:w-auto cursor-pointer ${
              leads.length === 0
                ? "bg-gray-300 dark:bg-slate-800 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/10 active:scale-95"
            }`}
          >
            <Download className="h-4 w-4" />
            <span>Export to CSV</span>
          </button>
        </div>
      </div>



      {/* Supabase Connection & Setup Status Banner */}
      <div className="mb-8">
        {fetchedFromSupabase && !supabaseError ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-400 p-4 rounded-xl flex items-start gap-3">
            <CheckCircle className="h-5 w-5 shrink-0 mt-0.5 text-emerald-500" />
            <div>
              <span className="font-bold text-sm block flex items-center gap-1.5">
                Supabase Integration Live & Synced (ID: {supabaseProjectId})
              </span>
              <p className="text-xs font-light mt-0.5 opacity-90">
                All lead submissions are automatically saved and read in real-time from your Supabase project table (<code className="font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded text-[11px] text-emerald-600 dark:text-emerald-300">leads</code>).
              </p>
            </div>
          </div>
        ) : supabaseConnected ? (
          <div className="bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-400 p-5 rounded-2xl space-y-4 shadow-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5.5 w-5.5 shrink-0 mt-0.5 text-amber-500" />
              <div>
                <span className="font-bold text-sm block text-amber-700 dark:text-amber-400">
                  {fetchedFromSupabase ? "Supabase Client Blocked by Security Policies (Action Required)" : "Supabase Client Connected (Action Required)"}
                </span>
                <p className="text-xs font-light mt-1 opacity-90 leading-relaxed text-gray-600 dark:text-slate-300">
                  {fetchedFromSupabase 
                    ? "We can query your table, but new lead submissions are blocked by Row-Level Security (RLS) policies on your Supabase leads table. Please disable RLS or add an insert policy to allow clients to send form entries."
                    : "Your project client has initialized successfully! However, we could not query the leads table in your database yet. This is because you need to create the table first. We are safely falling back to local file storage cache in the meantime."
                  }
                </p>
                {supabaseError && (
                  <div className="mt-2.5 p-2 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-700 dark:text-red-400 font-mono">
                    <span className="font-bold">Latest Error:</span> {supabaseError}
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-white/50 dark:bg-sophisticated-bg border border-amber-500/10 rounded-xl p-4 space-y-3">
              <span className="block text-xs font-bold text-gray-700 dark:text-slate-300">Run this SQL code inside your Supabase SQL Editor to activate:</span>
              <pre className="text-[10px] sm:text-xs font-mono bg-gray-50 dark:bg-sophisticated-card/50 p-3.5 rounded-lg overflow-x-auto text-gray-650 dark:text-slate-300 border border-gray-100 dark:border-white/5 leading-normal">
{`create table leads (
  id text primary key,
  name text not null,
  email text not null,
  phone text not null,
  city text,
  profession text,
  message text,
  created_at timestamptz default now()
);

-- Disable Row Level Security (RLS) to allow public form submissions
alter table leads disable row level security;`}
              </pre>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-gray-500">
                <span>Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline font-medium">Supabase Dashboard</a> &rarr; Select SQL Editor &rarr; Paste &amp; Run.</span>
                <button 
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(`create table leads (
  id text primary key,
  name text not null,
  email text not null,
  phone text not null,
  city text,
  profession text,
  message text,
  created_at timestamptz default now()
);

-- Disable Row Level Security (RLS) to allow public form submissions
alter table leads disable row level security;`);
                    setSqlCopied(true);
                    setTimeout(() => setSqlCopied(false), 3000);
                  }}
                  className="px-3 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 rounded-lg border border-amber-500/25 text-amber-700 dark:text-amber-400 font-semibold cursor-pointer transition-colors shrink-0 text-xs self-end sm:self-auto"
                >
                  {sqlCopied ? "Copied! ✨" : "Copy SQL Script"}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-red-500/10 border border-red-500/20 text-red-800 dark:text-red-400 p-4 rounded-xl flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-red-500" />
            <div>
              <span className="font-bold text-sm block">Supabase Client Offline</span>
              <p className="text-xs font-light mt-0.5 opacity-90">
                Please configure <code className="font-mono bg-red-500/10 px-1 py-0.5 rounded">SUPABASE_URL</code> and <code className="font-mono bg-red-500/10 px-1 py-0.5 rounded">SUPABASE_KEY</code> variables in your system environment.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Summary widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-50 dark:bg-sophisticated-bg border border-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-gray-900 dark:text-white">{leads.length}</span>
            <span className="text-xs text-gray-400">Total Leads Received</span>
          </div>
        </div>

        <div className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-purple-50 dark:bg-sophisticated-bg border border-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg">
            <Briefcase className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-gray-900 dark:text-white">
              {leads.filter((l) => l.profession === "Student").length}
            </span>
            <span className="text-xs text-gray-400">Student Enquiries</span>
          </div>
        </div>

        <div className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 dark:bg-sophisticated-bg border border-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-gray-900 dark:text-white">
              {Array.from(new Set(leads.map((l) => l.city).filter(Boolean))).length}
            </span>
            <span className="text-xs text-gray-400">Unique Cities Active</span>
          </div>
        </div>

        <div className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-cyan-50 dark:bg-sophisticated-bg border border-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-lg">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-sm font-semibold text-gray-900 dark:text-white">Active</span>
            <span className="text-xs text-gray-400">Real-time DB Sync</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 p-4 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="h-4.5 w-4.5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads by name, email, phone, or city..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-white"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="flex items-center space-x-2">
          <Filter className="h-4.5 w-4.5 text-gray-400" />
          <select
            value={professionFilter}
            onChange={(e) => setProfessionFilter(e.target.value)}
            className="border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-sophisticated-bg text-gray-800 dark:text-slate-200 py-2 px-3.5 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            {professionOptions.map((prof) => (
              <option key={prof} value={prof}>
                {prof}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Leads Table */}
      {errorMsg ? (
        <div className="p-8 text-center bg-red-50 dark:bg-sophisticated-card/40 text-red-600 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/30">
          <p className="font-semibold mb-2">Error Loading Leads</p>
          <p className="text-sm font-light mb-4">{errorMsg}</p>
          <button onClick={fetchLeads} className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 cursor-pointer">
            Retry Connection
          </button>
        </div>
      ) : isLoading ? (
        <div className="py-20 text-center space-y-3">
          <RefreshCw className="h-8 w-8 text-blue-600 animate-spin mx-auto" />
          <p className="text-sm text-gray-500 dark:text-slate-400 font-light">Loading leads from server cache...</p>
        </div>
      ) : filteredLeads.length === 0 ? (
        <div className="py-16 text-center border-2 border-dashed border-gray-200 dark:border-white/5 rounded-2xl bg-gray-50/50 dark:bg-sophisticated-card/20">
          <p className="text-gray-400 dark:text-slate-600 font-medium text-lg">No matching leads found</p>
          <p className="text-xs text-gray-500 dark:text-slate-400 font-light mt-1 max-w-sm mx-auto">
            Try adjusting your search keywords, switching your profession filter, or submit a new inquiry in the 'Apply Now' tab!
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-sophisticated-card border border-gray-200/50 dark:border-white/5 rounded-xl shadow-sm overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 dark:bg-sophisticated-bg/70 border-b border-gray-100 dark:border-white/5 text-xs font-bold text-gray-500 dark:text-slate-300 uppercase tracking-wider">
                <th className="py-4 px-5">Candidate Details</th>
                <th className="py-4 px-4">Contact Info</th>
                <th className="py-4 px-4">Profession & City</th>
                <th className="py-4 px-4">Inquiry Message</th>
                <th className="py-4 px-4">Submitted At</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  {/* Name and ID */}
                  <td className="py-4.5 px-5">
                    <span className="block font-semibold text-gray-950 dark:text-white leading-tight">{lead.name}</span>
                    <span className="block text-[10px] text-gray-400 dark:text-slate-500 font-mono mt-0.5">{lead.id}</span>
                  </td>

                  {/* Contact info */}
                  <td className="py-4.5 px-4 space-y-1 text-xs">
                    <span className="flex items-center gap-1.5 text-gray-700 dark:text-slate-300 hover:underline cursor-pointer">
                      <Mail className="h-3.5 w-3.5 text-blue-500" />
                      <span>{lead.email}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-700 dark:text-slate-300">
                      <Phone className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{lead.phone}</span>
                    </span>
                  </td>

                  {/* Profession and City */}
                  <td className="py-4.5 px-4 space-y-1.5">
                    <span className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${getProfessionBadgeStyle(lead.profession)}`}>
                      {lead.profession}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-red-400 shrink-0" />
                      <span>{lead.city}</span>
                    </span>
                  </td>

                  {/* Message body */}
                  <td className="py-4.5 px-4 max-w-[280px]">
                    <p className="text-xs text-gray-600 dark:text-slate-400 leading-normal line-clamp-2" title={lead.message}>
                      {lead.message}
                    </p>
                  </td>

                  {/* Submission date */}
                  <td className="py-4.5 px-4 whitespace-nowrap text-xs text-gray-500 dark:text-slate-400 font-mono">
                    {formatDate(lead.createdAt)}
                  </td>

                  {/* Row Actions */}
                  <td className="py-4.5 px-5 text-right whitespace-nowrap">
                    <button
                      onClick={() => handleDeleteLead(lead.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all"
                      title="Delete Inquiry"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
