"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { History, FileText, ArrowUpRight, Search, Trash2, Calendar, Award, Building2 } from "lucide-react";
import { getScoreColor } from "@/lib/utils";

export default function HistoryPage() {
  const [historyItems, setHistoryItems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("/api/history")
      .then((res) => res.json())
      .then((data) => {
        if (data.history) setHistoryItems(data.history);
      })
      .catch((e) => console.log("History page fetch warning", e));
  }, []);

  const filteredItems = historyItems.filter((item) =>
    item.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.targetRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.targetCompany.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <History className="w-7 h-7 text-violet-400" />
            <span>Analysis History</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Compare past resume uploads and track ATS score improvements over time.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search saved uploads..."
            className="w-full bg-slate-950 text-slate-200 text-xs pl-9 pr-4 py-2.5 rounded-xl border border-slate-800 focus:border-violet-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const theme = getScoreColor(item.atsScore);
          return (
            <div
              key={item.id}
              className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-violet-500/40 transition-all space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm truncate max-w-[150px]">{item.fileName}</h3>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${theme.bg} ${theme.text} ${theme.border}`}>
                  {item.atsScore} / 100
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-900">
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-teal-400" /> Role:
                  </span>
                  <span className="font-semibold text-white">{item.targetRole}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-indigo-400" /> Company:
                  </span>
                  <span className="font-semibold text-white">{item.targetCompany}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-teal-400 font-mono">{item.topRoleMatch}</span>
                <Link
                  href="/analysis"
                  className="px-3 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 text-xs font-semibold flex items-center gap-1 border border-violet-500/30"
                >
                  <span>Re-Inspect</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
