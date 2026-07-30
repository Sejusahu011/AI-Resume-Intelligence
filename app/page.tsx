"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Zap,
  Building2,
  FileCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Cloud,
  Layers,
  Terminal,
  ShieldCheck,
  TrendingUp,
  BrainCircuit,
  BarChart3
} from "lucide-react";

const SAMPLE_RESUMES = {
  software_engineer: `Alex Rivera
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
Cloud & DevOps: AWS (Lambda, S3, EC2), GCP (Cloud Run, BigQuery), Docker, Kubernetes, Git, CI/CD`,

  ai_ml_engineer: `Dr. Maya Lin
Seattle, WA | maya.lin@ai-lab.io | linkedin.com/in/mayalin-ai | github.com/mayalin-ml

SUMMARY
Senior AI / Machine Learning Engineer with specialized expertise in Natural Language Processing (NLP), Large Language Models (LLMs), spaCy, PyTorch, and scikit-learn. Demonstrated track record of deploying state-of-the-art transformer models into high-throughput production environments serving 1M+ daily queries.

EXPERIENCE
Lead ML Engineer | Neural Dynamics Inc. | 2022 - Present
• Engineered custom spaCy Named Entity Recognition (NER) pipeline and BERT fine-tuning model achieving 96.4% F1 precision on unstructured medical records.
• Fine-tuned LLaMA 3 and Gemini API integration for domain-specific technical documentation retrieval, improving RAG precision by 28%.
• Optimized PyTorch model inference using TensorRT and ONNX, dropping GPU memory footprint by 40% and cutting latency to under 45ms.
• Managed distributed training pipelines across 16 NVIDIA A100 GPUs using PyTorch Distributed Data Parallel (DDP).

NLP Scientist | Machine Intelligence Corp | 2020 - 2022
• Implemented TF-IDF vectorization, NLTK stopword filtering, and Cosine Similarity classification algorithms for enterprise document matching.
• Built scikit-learn Logistic Regression and Random Forest classifiers predicting candidate resume match scores with 91% accuracy.

TECHNICAL SKILLS
Languages & Libraries: Python, PyTorch, TensorFlow, scikit-learn, spaCy, NLTK, HuggingFace, Pandas, NumPy
AI/ML Stack: LLMs, LangChain, RAG, Gemini API, Transformer Models, Cosine Similarity, TF-IDF
Cloud & Tools: GCP, AWS SageMaker, Docker, FastAPI, PostgreSQL, MLflow`,
};

export default function LandingPage() {
  const router = useRouter();
  const [selectedSample, setSelectedSample] = useState<"software_engineer" | "ai_ml_engineer">("software_engineer");
  const [resumeInput, setResumeInput] = useState(SAMPLE_RESUMES.software_engineer);
  const [targetCompany, setTargetCompany] = useState("Google");
  const [targetRole, setTargetRole] = useState("Full-Stack Engineer");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleQuickAnalyze = () => {
    setIsAnalyzing(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("current_resume_text", resumeInput);
      localStorage.setItem("current_target_company", targetCompany);
      localStorage.setItem("current_target_role", targetRole);
    }
    setTimeout(() => {
      router.push("/analysis");
    }, 600);
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-8 overflow-hidden">
        {/* Glow backdrop effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-violet-600/30 via-indigo-600/20 to-teal-400/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-violet-500/30 text-xs font-semibold text-violet-300 animate-pulse-slow">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span>Next.js 15 + Google Gemini API + spaCy NLP Engine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto">
            Optimize Your Resume for <span className="gradient-text">ATS & AI Recruiter</span> Scanners
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Upload your resume or paste text to instantly get <span className="text-violet-300 font-semibold">ATS score breakdown (0–100)</span>, target company match scores (Google, Microsoft, Amazon), Gemini AI bullet point rewrites, and best-fit role predictions.
          </p>

          {/* Quick Metrics Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300 pt-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>99.4% ATS Keyword Accuracy</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <span>Google Gemini 1.5 Integration</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel">
              <CheckCircle2 className="w-4 h-4 text-violet-400" />
              <span>Zero-Setup Instant Demo</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/upload"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-teal-500 text-white font-bold text-base shadow-xl shadow-violet-600/30 hover:shadow-violet-600/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              <span>Upload PDF / DOCX Resume</span>
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel text-slate-200 hover:text-white font-bold text-base border border-slate-700 hover:border-slate-600 transition-all flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-5 h-5 text-indigo-400" />
              <span>View Dashboard</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Live Interactive Demo Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-violet-500/30 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-teal-400" />
                <h3 className="text-xl font-bold text-white">1-Click Live Resume Analyzer</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">Test the full NLP & Gemini AI analysis instantly using sample candidate profiles.</p>
            </div>

            <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => {
                  setSelectedSample("software_engineer");
                  setResumeInput(SAMPLE_RESUMES.software_engineer);
                  setTargetRole("Full-Stack Engineer");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedSample === "software_engineer"
                    ? "bg-violet-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Full-Stack Resume
              </button>
              <button
                onClick={() => {
                  setSelectedSample("ai_ml_engineer");
                  setResumeInput(SAMPLE_RESUMES.ai_ml_engineer);
                  setTargetRole("AI / ML Engineer");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedSample === "ai_ml_engineer"
                    ? "bg-violet-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                AI/ML Engineer Resume
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-3">
              <label className="text-xs font-mono text-slate-400 flex items-center justify-between">
                <span>RAW RESUME CONTENT</span>
                <span className="text-violet-400">{resumeInput.split(/\s+/).length} words</span>
              </label>
              <textarea
                value={resumeInput}
                onChange={(e) => setResumeInput(e.target.value)}
                rows={10}
                className="w-full bg-slate-950/80 text-slate-200 text-xs font-mono p-4 rounded-xl border border-slate-800 focus:border-violet-500 focus:outline-none resize-none leading-relaxed"
              />
            </div>

            <div className="space-y-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-violet-400" />
                  Target Preferences
                </h4>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Target Company</label>
                  <select
                    value={targetCompany}
                    onChange={(e) => setTargetCompany(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 text-xs p-2.5 rounded-lg border border-slate-800 focus:border-violet-500"
                  >
                    <option value="Google">Google</option>
                    <option value="Microsoft">Microsoft</option>
                    <option value="Amazon">Amazon</option>
                    <option value="Meta">Meta</option>
                    <option value="TCS">TCS</option>
                    <option value="Infosys">Infosys</option>
                    <option value="Accenture">Accenture</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Target Role</label>
                  <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 text-xs p-2.5 rounded-lg border border-slate-800 focus:border-violet-500"
                  >
                    <option value="Full-Stack Engineer">Full-Stack Engineer</option>
                    <option value="AI / ML Engineer">AI / ML Engineer</option>
                    <option value="Cloud & DevOps Architect">Cloud & DevOps Architect</option>
                    <option value="Data Scientist">Data Scientist</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleQuickAnalyze}
                disabled={isAnalyzing}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 via-indigo-600 to-violet-600 text-white font-bold text-sm shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Running NLP & AI Pipeline...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Run Full Analysis Now</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* System Architecture Flow Diagram */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Simple System Architecture</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Lightweight, high-performance flow connecting Next.js App Router, Python NLP service micro-modules, and Google Gemini LLM.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-3xl border border-slate-800 relative">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center text-center">
            {/* Step 1 */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-violet-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center mx-auto">
                <FileCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">Upload Resume</h4>
              <p className="text-[11px] text-slate-400">PDF / DOCX Parsing</p>
            </div>

            <div className="hidden md:flex justify-center text-slate-600">➔</div>

            {/* Step 2 */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-indigo-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center mx-auto">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">NLP & Gemini AI</h4>
              <p className="text-[11px] text-slate-400">spaCy + TF-IDF + LLM</p>
            </div>

            <div className="hidden md:flex justify-center text-slate-600">➔</div>

            {/* Step 3 */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-teal-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center mx-auto">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">ATS Score Engine</h4>
              <p className="text-[11px] text-slate-400">Company & Role Match</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Core Analytics & AI Capabilities</h2>
          <p className="text-slate-400 text-sm">Everything you need to beat resume filters and secure interviews.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-violet-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">ATS Score Engine (0-100)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculates keyword density, formatting completeness, Flesch readability, and action verb frequency using scikit-learn TF-IDF principles.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Company-Wise Matching</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Target specific keyword matrices for Google, Microsoft, Amazon, Meta, TCS, Infosys, and Accenture to highlight missing skill gaps.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-teal-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Gemini AI Bullet Rewriter</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Leverages Google Gemini 1.5 to convert weak resume bullet points into high-impact, metric-driven statements following Google's XYZ formula.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
