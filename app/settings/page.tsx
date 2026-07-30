"use client";

import { useState, useEffect } from "react";
import { Settings, Key, Sparkles, Building2, CheckCircle2, ShieldCheck } from "lucide-react";

export default function SettingsPage() {
  const [geminiKey, setGeminiKey] = useState("");
  const [defaultCompany, setDefaultCompany] = useState("Google");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedKey = localStorage.getItem("user_gemini_api_key");
      const storedComp = localStorage.getItem("user_default_company");
      if (storedKey) setGeminiKey(storedKey);
      if (storedComp) setDefaultCompany(storedComp);
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem("user_gemini_api_key", geminiKey);
      localStorage.setItem("user_default_company", defaultCompany);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Settings className="w-7 h-7 text-indigo-400" />
          <span>Application Settings</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure your Google Gemini API Key and target preferences.</p>
      </div>

      <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
        {saved && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Settings updated successfully!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Key className="w-4 h-4 text-violet-400" />
                Google Gemini API Key (Optional)
              </span>
              <span className="text-[11px] text-slate-500">Stored locally in browser</span>
            </label>
            <input
              type="password"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder="AIzaSy... (Leave empty to use built-in smart advisor)"
              className="w-full bg-slate-950 text-slate-200 text-sm p-3 rounded-xl border border-slate-800 focus:border-violet-500 focus:outline-none font-mono"
            />
            <p className="text-[11px] text-slate-400">
              Provide your personal Gemini API Key from Google AI Studio for live Gemini 1.5 API calls.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-indigo-400" />
              Default Target Company Preset
            </label>
            <select
              value={defaultCompany}
              onChange={(e) => setDefaultCompany(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 text-sm p-3 rounded-xl border border-slate-800 focus:border-violet-500"
            >
              <option value="Google">Google</option>
              <option value="Microsoft">Microsoft</option>
              <option value="Amazon">Amazon</option>
              <option value="Meta">Meta</option>
              <option value="TCS">TCS</option>
              <option value="Infosys">Infosys</option>
              <option value="Accenture">Accenture</option>
            </select>
          </div>

          <div className="p-4 rounded-2xl bg-violet-950/20 border border-violet-500/30 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong className="text-white">Zero-Code Mode Active:</strong> All features (ATS score gauge, company matrices, role recommendations, and AI rewrites) are active and fully operational without mandatory external setup.
            </p>
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-xs shadow-lg hover:brightness-110 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </form>
      </div>
    </div>
  );
}
