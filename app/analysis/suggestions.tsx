"use client";

import { useState } from "react";
import { Sparkles, Copy, Check, ArrowRight } from "lucide-react";

interface AIRecommendationItem {
  section: string;
  issue: string;
  recommendation: string;
  improvedBullet: string;
}

interface SuggestionsProps {
  suggestions: AIRecommendationItem[];
  executiveSummary?: string;
}

export default function SuggestionsModule({ suggestions, executiveSummary }: SuggestionsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-violet-500/40 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-400" />
            <h3 className="text-xl font-bold text-white">Google Gemini AI Resume Rewriter</h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Transform passive duty bullet points into high-impact, metric-driven statements tailored for top tech recruiters.
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/30">
          Gemini 1.5 Powered
        </span>
      </div>

      {executiveSummary && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-950/40 via-indigo-950/40 to-slate-900 border border-violet-500/30 space-y-1.5">
          <span className="text-[11px] font-mono text-violet-400 uppercase font-bold">RECRUITER EXECUTIVE SUMMARY</span>
          <p className="text-xs text-slate-200 leading-relaxed font-sans">{executiveSummary}</p>
        </div>
      )}

      <div className="space-y-4">
        {suggestions.map((item, index) => (
          <div
            key={index}
            className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3 hover:border-violet-500/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded bg-slate-800 text-violet-300 text-[11px] font-mono font-semibold">
                Section: {item.section}
              </span>
              <button
                onClick={() => handleCopy(item.improvedBullet, index)}
                className="px-3 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 text-xs font-semibold transition-all flex items-center gap-1.5 border border-violet-500/30"
              >
                {copiedIndex === index ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Rewrite</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-rose-400 uppercase font-bold">CURRENT ISSUE</span>
                <p className="text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed">
                  {item.issue}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold">STRATEGIC ADVICE</span>
                <p className="text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed">
                  {item.recommendation}
                </p>
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                HIGH-IMPACT BULLET REWRITE (GOOGLE XYZ FORMULA)
              </span>
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs font-mono leading-relaxed">
                {item.improvedBullet}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
