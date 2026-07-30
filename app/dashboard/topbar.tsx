"use client";

import { useState, useEffect } from "react";
import { Search, Bell, Sparkles, UserCheck } from "lucide-react";

export default function Topbar() {
  const [userName, setUserName] = useState("Alex Johnson");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("ai_resume_auth_user");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.displayName) setUserName(parsed.displayName);
        } catch (e) {}
      }
    }
  }, []);

  return (
    <header className="h-16 glass-panel border-b border-slate-800 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search keywords, skills, or saved analyses..."
            className="w-full bg-slate-950/80 text-slate-200 text-xs pl-9 pr-4 py-2 rounded-xl border border-slate-800 focus:border-violet-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>System Status: Operational</span>
        </div>

        <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-violet-500 absolute top-1.5 right-1.5" />
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center border border-violet-400/30">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-white leading-tight">{userName}</span>
            <span className="text-[10px] text-slate-400">Pro Candidate</span>
          </div>
        </div>
      </div>
    </header>
  );
}
