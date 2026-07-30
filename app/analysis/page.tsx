"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ATSScoreModule from "./ats-score";
import CompanyScoreModule from "./company-score";
import StrengthsModule from "./strengths";
import WeaknessesModule from "./weaknesses";
import SuggestionsModule from "./suggestions";
import RoleRecommendationModule from "./role-recommendation";
import { calculateATSScore, ATSScoreBreakdown } from "@/lib/ats";
import { evaluateCompanyScores, predictBestFitRoles, CompanyScoreMatch, RoleRecommendation } from "@/lib/nlp-engine";
import { generateGeminiFeedback, AIAnalysisResult } from "@/lib/gemini";
import { Sparkles, Download, ArrowLeft, RefreshCw, FileText } from "lucide-react";
import { ScoreRadarChart, CompanyBarChart } from "@/components/score-chart";

const DEFAULT_RESUME_TEXT = `Alex Rivera
San Francisco, CA | alex.rivera@email.com | (555) 019-2834 | linkedin.com/in/alexrivera | github.com/alexrivera

PROFESSIONAL SUMMARY
Results-driven Senior Full-Stack Engineer with 5+ years of experience architecting scalable web applications using React, Next.js, TypeScript, Node.js, and Amazon Web Services (AWS). Spearheaded microservices migration that improved system throughput by 45% and reduced latency by 120ms for 250K+ daily active users.

WORK EXPERIENCE
Senior Software Engineer | TechScale Solutions | 2023 - Present
• Spearheaded frontend architecture redesign using Next.js 15 App Router, TypeScript, and Tailwind CSS, increasing page load speed by 52%.
• Architected scalable microservices using Node.js, Express, PostgreSQL, and Redis, processing 15,000+ API requests per minute.
• Reduced AWS infrastructure costs by $18,000 annually by migrating legacy EC2 instances to AWS Lambda and Docker containers on Cloud Run.
• Mentored 6 junior engineers and instituted automated CI/CD pipelines via GitHub Actions, reducing bug regression by 35%.

Full-Stack Developer | Innovate Labs | 2021 - 2023
• Built real-time analytics dashboard with React, Redux, GraphQL, and WebSockets handling 100K+ concurrent data streams.
• Developed REST APIs in Python FastAPI and integrated Google Cloud BigQuery for predictive user telemetry analytics.
• Reduced database query bottlenecks by 40% through index optimization and PostgreSQL connection pooling.

EDUCATION
B.S. in Computer Science | University of California, Berkeley | 2017 - 2021

TECHNICAL SKILLS
Languages: TypeScript, JavaScript, Python, SQL, HTML5, CSS3, C++
Frameworks: React, Next.js, Node.js, Express, FastAPI, Tailwind CSS, Redux
Cloud & DevOps: AWS (Lambda, S3, EC2), GCP (Cloud Run, BigQuery), Docker, Kubernetes, Git, CI/CD`;

export default function AnalysisDashboardPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "company" | "ai_rewriter" | "roles">("overview");
  const [resumeText, setResumeText] = useState(DEFAULT_RESUME_TEXT);
  const [targetCompany, setTargetCompany] = useState("Google");
  const [targetRole, setTargetRole] = useState("Full-Stack Engineer");

  const [atsBreakdown, setAtsBreakdown] = useState<ATSScoreBreakdown | null>(null);
  const [companyScores, setCompanyScores] = useState<CompanyScoreMatch[]>([]);
  const [roleRecs, setRoleRecs] = useState<RoleRecommendation[]>([]);
  const [aiFeedback, setAiFeedback] = useState<AIAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedText = localStorage.getItem("current_resume_text");
      const storedCompany = localStorage.getItem("current_target_company");
      const storedRole = localStorage.getItem("current_target_role");

      if (storedText && storedText.length > 30) setResumeText(storedText);
      if (storedCompany) setTargetCompany(storedCompany);
      if (storedRole) setTargetRole(storedRole);
    }
  }, []);

  useEffect(() => {
    runFullAnalysis();
  }, [resumeText, targetCompany, targetRole]);

  const runFullAnalysis = async () => {
    setIsLoading(true);

    const ats = calculateATSScore(resumeText, ["react", "typescript", "node.js", "python", "aws", "docker"]);
    const comp = evaluateCompanyScores(resumeText);
    const roles = predictBestFitRoles(resumeText);

    setAtsBreakdown(ats);
    setCompanyScores(comp);
    setRoleRecs(roles);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, targetRole, targetCompany }),
      });
      const data = await res.json();
      if (data.aiFeedback) {
        setAiFeedback(data.aiFeedback);
      }
    } catch (e) {
      console.warn("AI route fetch fallback:", e);
    }

    setIsLoading(false);
  };

  const handleDownloadReport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      targetCompany,
      targetRole,
      atsScore: atsBreakdown?.overallScore,
      atsBreakdown,
      companyScores,
      roleRecs,
      aiFeedback,
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Resume_Analysis_Report_${targetCompany}.json`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Bar Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1">
          <Link href="/upload" className="text-xs text-violet-400 hover:underline flex items-center gap-1 font-mono">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Upload
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <span>Analysis Dashboard</span>
            <span className="text-xs font-mono font-normal px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/30">
              {targetCompany} • {targetRole}
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runFullAnalysis}
            className="p-2.5 rounded-xl glass-panel text-slate-300 hover:text-white hover:border-violet-500/40 transition-all"
            title="Re-run Pipeline"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-violet-400" : ""}`} />
          </button>
          <button
            onClick={handleDownloadReport}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-xs shadow-lg hover:brightness-110 transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "overview"
              ? "bg-violet-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          ATS Score & Overview
        </button>
        <button
          onClick={() => setActiveTab("company")}
          className={`px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "company"
              ? "bg-violet-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Company Match Matrix
        </button>
        <button
          onClick={() => setActiveTab("ai_rewriter")}
          className={`px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "ai_rewriter"
              ? "bg-violet-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Gemini AI Smart Rewriter
        </button>
        <button
          onClick={() => setActiveTab("roles")}
          className={`px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === "roles"
              ? "bg-violet-600 text-white shadow-md"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Role Recommendation
        </button>
      </div>

      {/* Main Tab Views */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          {atsBreakdown && <ATSScoreModule data={atsBreakdown} />}

          {/* Skill Radar Chart */}
          {atsBreakdown && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3">Resume Score Radar — Sub-Score Breakdown</h3>
              <ScoreRadarChart
                data={[
                  { subject: "Keyword Match", score: atsBreakdown.keywordScore, fullMark: 100 },
                  { subject: "Formatting", score: atsBreakdown.formattingScore, fullMark: 100 },
                  { subject: "Impact Metrics", score: atsBreakdown.impactScore, fullMark: 100 },
                  { subject: "Readability", score: atsBreakdown.readabilityScore, fullMark: 100 },
                  { subject: "Action Verbs", score: Math.min(100, atsBreakdown.actionVerbsCount * 10), fullMark: 100 },
                ]}
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StrengthsModule
              strengths={
                aiFeedback?.strengths || [
                  "Strong technical foundation in modern TypeScript, React & Node.js.",
                  "Clear metric-driven experience section with quantifiable outcome stats.",
                  "Includes essential Cloud Infrastructure & DevOps keywords.",
                ]
              }
            />
            <WeaknessesModule
              weaknesses={
                aiFeedback?.weaknesses || [
                  "Summary section could be more explicitly tailored to target company.",
                  "Could add more system architecture highlights to experience bullets.",
                  "Action verb variety in projects section can be expanded.",
                ]
              }
            />
          </div>
        </div>
      )}

      {activeTab === "company" && (
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3">Company Match Score Overview</h3>
            <CompanyBarChart
              data={companyScores.map((c) => ({ company: c.company, score: c.matchScore }))}
              selectedCompany={targetCompany}
            />
          </div>
          <CompanyScoreModule companyScores={companyScores} selectedTarget={targetCompany} />
        </div>
      )}

      {activeTab === "ai_rewriter" && (
        <SuggestionsModule
          suggestions={
            aiFeedback?.resumeSuggestions || [
              {
                section: "Work Experience",
                issue: "Bullet point describes duties rather than measurable ROI.",
                recommendation: "Use the Google XYZ Formula: 'Accomplished [X], as measured by [Y], by doing [Z]'.",
                improvedBullet:
                  "Spearheaded microservices migration using Node.js & React, improving system throughput by 45% and reducing latency by 120ms for 250K+ daily active users.",
              },
              {
                section: "Technical Skills",
                issue: "Skills list lacks explicit modern cloud deployment tags.",
                recommendation: "Categorize skills explicitly into Languages, Frameworks, Cloud Infrastructure, and Developer Tools.",
                improvedBullet:
                  "Core Skills: TypeScript, React, Next.js 15, Python, PostgreSQL, Docker, AWS (Lambda, Cloud Run), CI/CD.",
              },
            ]
          }
          executiveSummary={aiFeedback?.executiveSummary}
        />
      )}

      {activeTab === "roles" && <RoleRecommendationModule recommendations={roleRecs} />}
    </div>
  );
}
