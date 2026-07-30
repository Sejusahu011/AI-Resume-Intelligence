"use client";

import { Award, CheckCircle2, AlertTriangle, FileText, Check } from "lucide-react";
import { ATSScoreBreakdown } from "@/lib/ats";
import { getScoreColor } from "@/lib/utils";

interface ATSScoreProps {
  data: ATSScoreBreakdown;
}

export default function ATSScoreModule({ data }: ATSScoreProps) {
  const theme = getScoreColor(data.overallScore);

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-6 text-center sm:text-left">
          {/* Circular Score Ring */}
          <div className="relative w-28 h-28 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={theme.text}
                strokeDasharray={`${data.overallScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-extrabold text-white">{data.overallScore}</span>
              <span className="text-[10px] font-mono text-slate-400">OUT OF 100</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white">Overall ATS Score</h3>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${theme.bg} ${theme.text} ${theme.border}`}>
                {theme.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Calculated using TF-IDF term frequency, standard ATS section parsing, Flesch readability, and action verb frequency.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            Words: <span className="text-white font-bold">{data.wordCount}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            Action Verbs: <span className="text-violet-400 font-bold">{data.actionVerbsCount}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            Metrics: <span className="text-teal-400 font-bold">{data.quantifiableMetricsCount}</span>
          </div>
        </div>
      </div>

      {/* Sub-score Progress Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Keyword Density</span>
            <span className="font-bold text-white">{data.keywordScore}%</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
            <div className="bg-violet-500 h-full rounded-full" style={{ width: `${data.keywordScore}%` }} />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Section Formatting</span>
            <span className="font-bold text-white">{data.formattingScore}%</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${data.formattingScore}%` }} />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Action & Metric Impact</span>
            <span className="font-bold text-white">{data.impactScore}%</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
            <div className="bg-teal-500 h-full rounded-full" style={{ width: `${data.impactScore}%` }} />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Readability</span>
            <span className="font-bold text-white">{data.readabilityScore}%</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: `${data.readabilityScore}%` }} />
          </div>
        </div>
      </div>

      {/* Required Sections Checklist */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Essential ATS Section Parsing</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {data.sectionsFound.map((sec) => (
            <div
              key={sec.name}
              className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-medium ${
                sec.present
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-slate-900/60 border-slate-800 text-slate-500"
              }`}
            >
              {sec.present ? (
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-slate-500 flex-shrink-0" />
              )}
              <span className="truncate">{sec.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
