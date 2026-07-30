"use client";

import { CheckCircle2, ShieldCheck, ThumbsUp } from "lucide-react";

interface StrengthsProps {
  strengths: string[];
}

export default function StrengthsModule({ strengths }: StrengthsProps) {
  return (
    <div className="glass-panel p-6 rounded-3xl border border-emerald-500/30 space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
          <ThumbsUp className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">Detected Strengths</h3>
          <p className="text-[11px] text-slate-400">Competitive advantages identified in your candidate profile.</p>
        </div>
      </div>

      <div className="space-y-3">
        {strengths.map((item, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-slate-200 text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
