"use client";

import { useState, useCallback } from "react";
import { calculateATSScore, ATSScoreBreakdown } from "@/lib/ats";
import { evaluateCompanyScores, predictBestFitRoles, CompanyScoreMatch, RoleRecommendation } from "@/lib/nlp-engine";
import type { ResumeAnalysisResult } from "@/types";

export function useResumeStore() {
  const [resumeText, setResumeText] = useState<string>("");
  const [targetCompany, setTargetCompany] = useState<string>("Google");
  const [targetRole, setTargetRole] = useState<string>("Full-Stack Engineer");
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Restore from localStorage on mount
  const restoreFromStorage = useCallback(() => {
    if (typeof window === "undefined") return;
    const text = localStorage.getItem("current_resume_text");
    const company = localStorage.getItem("current_target_company");
    const role = localStorage.getItem("current_target_role");
    if (text) setResumeText(text);
    if (company) setTargetCompany(company);
    if (role) setTargetRole(role);
  }, []);

  const persistToStorage = useCallback(
    (text: string, company: string, role: string) => {
      if (typeof window === "undefined") return;
      localStorage.setItem("current_resume_text", text);
      localStorage.setItem("current_target_company", company);
      localStorage.setItem("current_target_role", role);
    },
    []
  );

  const runAnalysis = useCallback(
    async (
      text: string,
      company: string = targetCompany,
      role: string = targetRole
    ): Promise<ResumeAnalysisResult | null> => {
      if (!text || text.length < 20) {
        setError("Resume text too short. Please provide a valid resume.");
        return null;
      }

      setIsAnalyzing(true);
      setError(null);

      try {
        // Client-side analysis (instant, no server roundtrip needed)
        const atsBreakdown = calculateATSScore(text, [
          "react", "typescript", "node.js", "python", "aws", "docker",
          "postgresql", "rest api", "git", "ci/cd", "sql",
        ]);

        const companyScores = evaluateCompanyScores(text);
        const roleRecommendations = predictBestFitRoles(text);

        // Server-side Gemini AI call (async, graceful fallback built-in)
        let aiFeedback = undefined;
        try {
          const res = await fetch("/api/ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ resumeText: text, targetRole: role, targetCompany: company }),
          });
          const data = await res.json();
          if (data.aiFeedback) aiFeedback = data.aiFeedback;
        } catch (e) {
          console.warn("Gemini AI route warning — using fallback advisor:", e);
        }

        const result: ResumeAnalysisResult = {
          targetCompany: company,
          targetRole: role,
          resumeText: text,
          atsBreakdown,
          companyScores,
          roleRecommendations,
          aiFeedback,
        };

        setAnalysisResult(result);
        persistToStorage(text, company, role);

        // Save to history API
        try {
          await fetch("/api/history", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fileName: "Analyzed Resume.txt",
              targetRole: role,
              targetCompany: company,
              atsScore: atsBreakdown.overallScore,
              topRoleMatch: `${roleRecommendations[0]?.role} (${roleRecommendations[0]?.matchPercentage}%)`,
            }),
          });
        } catch (e) {
          // History save is non-critical
        }

        return result;
      } catch (err: any) {
        setError(err?.message || "Analysis failed. Please try again.");
        return null;
      } finally {
        setIsAnalyzing(false);
      }
    },
    [targetCompany, targetRole, persistToStorage]
  );

  return {
    resumeText,
    setResumeText,
    targetCompany,
    setTargetCompany,
    targetRole,
    setTargetRole,
    analysisResult,
    isAnalyzing,
    error,
    runAnalysis,
    restoreFromStorage,
  };
}
