"use client";

import { Award, CheckCircle2, AlertTriangle, TrendingUp, Layers, ChevronRight } from "lucide-react";
import { RoleRecommendation } from "@/lib/nlp-engine";

interface RoleRecommendationProps {
  recommendations: RoleRecommendation[];
}

export default function RoleRecommendationModule({ recommendations }: RoleRecommendationProps) {
  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-teal-400" />
            Best-Fit Role Prediction
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Top job roles predicted based on skill taxonomy vectorization and experience context.
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/30">
          scikit-learn Classifier
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {recommendations.map((rec, index) => (
          <div
            key={rec.role}
            className={`p-5 rounded-2xl border space-y-4 ${
              index === 0
                ? "bg-teal-950/30 border-teal-500/50 shadow-lg shadow-teal-500/10"
                : "bg-slate-950/60 border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white text-base">{rec.role}</h4>
                  {index === 0 && (
                    <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[10px] font-bold border border-teal-500/40">
                      #1 Match
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{rec.description}</p>
              </div>

              <div className="text-right">
                <span className="text-2xl font-extrabold text-white">{rec.matchPercentage}%</span>
                <p className="text-[10px] text-slate-500">Skill Match</p>
              </div>
            </div>

            {/* Match Bar */}
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${index === 0 ? "bg-teal-400" : "bg-indigo-500"}`}
                style={{ width: `${rec.matchPercentage}%` }}
              />
            </div>

            {/* Matched vs Missing Skills */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block mb-1">MATCHED COMPETENCIES</span>
                <div className="flex flex-wrap gap-1">
                  {rec.matchedSkills.slice(0, 5).map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono text-slate-400 block mb-1">SKILL GAPS</span>
                <div className="flex flex-wrap gap-1">
                  {rec.missingSkills.slice(0, 4).map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Growth Path */}
            <div className="pt-2 border-t border-slate-900">
              <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Recommended Career Path</span>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-300 font-medium overflow-x-auto">
                {rec.growthPath.map((step, i) => (
                  <span key={step} className="flex items-center gap-1">
                    <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">{step}</span>
                    {i < rec.growthPath.length - 1 && <ChevronRight className="w-3 h-3 text-slate-600" />}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
