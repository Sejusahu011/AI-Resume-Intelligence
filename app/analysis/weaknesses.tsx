"use client";

import { AlertTriangle, ThumbsDown } from "lucide-react";

interface WeaknessesProps {
  weaknesses: string[];
}

export default function WeaknessesModule({ weaknesses }: WeaknessesProps) {
  return (
    <div className="glass-panel p-6 rounded-3xl border border-rose-500/30 space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">Areas for Improvement</h3>
          <p className="text-[11px] text-slate-400">Presentation flaws or missing credentials detected by parser.</p>
        </div>
      </div>

      <div className="space-y-3">
        {weaknesses.map((item, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 text-slate-200 text-xs">
            <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
