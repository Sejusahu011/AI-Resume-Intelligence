"use client";

import { Building2, CheckCircle2, XCircle, ChevronRight, Award } from "lucide-react";
import { CompanyScoreMatch } from "@/lib/nlp-engine";
import { getScoreColor } from "@/lib/utils";

interface CompanyScoreProps {
  companyScores: CompanyScoreMatch[];
  selectedTarget: string;
}

export default function CompanyScoreModule({ companyScores, selectedTarget }: CompanyScoreProps) {
  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            Target Company Match Matrix
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Compare candidate skill compatibility against tech giants and enterprise IT firms.
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
          Target: {selectedTarget}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {companyScores.map((c) => {
          const theme = getScoreColor(c.matchScore);
          const isTarget = c.company.toLowerCase() === selectedTarget.toLowerCase();

          return (
            <div
              key={c.company}
              className={`p-5 rounded-2xl border transition-all space-y-4 ${
                isTarget
                  ? "bg-indigo-950/40 border-indigo-500/50 shadow-lg shadow-indigo-500/10"
                  : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm text-white">
                    {c.company.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{c.company}</h4>
                    <span className="text-[10px] font-mono text-slate-400">{c.verdict}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-xl font-extrabold ${theme.text}`}>{c.matchScore}%</span>
                  <p className="text-[10px] text-slate-500">Match Rate</p>
                </div>
              </div>

              {/* Matched Skills */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-slate-400 block">MATCHED KEYWORDS ({c.matchedSkills.length})</span>
                <div className="flex flex-wrap gap-1">
                  {c.matchedSkills.length > 0 ? (
                    c.matchedSkills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-slate-500 italic">None detected</span>
                  )}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-slate-400 block">MISSING CRITICAL SKILLS ({c.missingSkills.length})</span>
                <div className="flex flex-wrap gap-1">
                  {c.missingSkills.length > 0 ? (
                    c.missingSkills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[10px] font-medium flex items-center gap-1">
                        <XCircle className="w-2.5 h-2.5" />
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-emerald-400 font-medium">All keywords matched!</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
