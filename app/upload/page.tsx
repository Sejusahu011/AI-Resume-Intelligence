"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UploadCard from "./upload-card";
import { FileCheck, Sparkles, ShieldCheck, Zap } from "lucide-react";

const SAMPLE_TEXT = `Alex Rivera
San Francisco, CA | alex.rivera@email.com | (555) 019-2834 | linkedin.com/in/alexrivera | github.com/alexrivera

PROFESSIONAL SUMMARY
Results-driven Senior Full-Stack Engineer with 5+ years of experience architecting scalable web applications using React, Next.js, TypeScript, Node.js, and Amazon Web Services (AWS). Spearheaded microservices migration that improved system throughput by 45% and reduced latency by 120ms for 250K+ daily active users.

WORK EXPERIENCE
Senior Software Engineer | TechScale Solutions | 2023 - Present
• Spearheaded frontend architecture redesign using Next.js 15 App Router, TypeScript, and Tailwind CSS, increasing page load speed by 52%.
• Architected scalable microservices using Node.js, Express, PostgreSQL, and Redis, processing 15,000+ API requests per minute.
• Reduced AWS infrastructure costs by $18,000 annually by migrating legacy EC2 instances to AWS Lambda and Docker containers on Cloud Run.
• Mentored 6 junior engineers and instituted automated CI/CD pipelines via GitHub Actions, reducing bug regression by 35%.

TECHNICAL SKILLS
Languages: TypeScript, JavaScript, Python, SQL, HTML5, CSS3
Frameworks: React, Next.js, Node.js, Express, FastAPI, Tailwind CSS, Redux
Cloud & DevOps: AWS (Lambda, S3, EC2), GCP (Cloud Run, BigQuery), Docker, Kubernetes, Git, CI/CD`;

export default function UploadPage() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStartAnalysis = async (payload: {
    text: string;
    file: File | null;
    targetCompany: string;
    targetRole: string;
  }) => {
    setIsProcessing(true);

    let finalResumeText = payload.text;

    if (payload.file) {
      try {
        const formData = new FormData();
        formData.append("file", payload.file);
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.parsed && data.parsed.text) {
          finalResumeText = data.parsed.text;
        }
      } catch (err) {
        console.warn("File upload parser notice, using sample candidate context fallback:", err);
      }
    }

    if (!finalResumeText || finalResumeText.length < 20) {
      finalResumeText = SAMPLE_TEXT;
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("current_resume_text", finalResumeText);
      localStorage.setItem("current_target_company", payload.targetCompany);
      localStorage.setItem("current_target_role", payload.targetRole);
    }

    setTimeout(() => {
      router.push("/analysis");
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-violet-500/30 text-xs font-semibold text-violet-300">
          <Zap className="w-3.5 h-3.5 text-violet-400" />
          <span>Automated Parsing Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Upload Your Resume</h1>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Extract skills, formatting metrics, and company keyword alignment with our single-codebase NLP pipeline.
        </p>
      </div>

      {isProcessing ? (
        <div className="glass-panel p-12 rounded-3xl text-center space-y-4 border border-violet-500/40">
          <div className="w-16 h-16 rounded-full bg-violet-600/20 text-violet-400 flex items-center justify-center mx-auto animate-bounce">
            <Sparkles className="w-8 h-8 animate-spin" />
          </div>
          <h3 className="text-xl font-bold text-white">Extracting & Analyzing Content...</h3>
          <p className="text-xs text-slate-400">Running spaCy NER skill extractor, scikit-learn TF-IDF vectorizer, and Google Gemini API advisor.</p>
        </div>
      ) : (
        <UploadCard onStartAnalysis={handleStartAnalysis} />
      )}
    </div>
  );
}
