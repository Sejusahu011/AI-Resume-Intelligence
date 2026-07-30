import Link from "next/link";
import { Sparkles, Cpu, Layers, ShieldCheck, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full glass-panel border-t border-slate-800 mt-20 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white tracking-tight">AI Resume Analyzer</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enterprise-grade ATS score optimizer, Google Gemini API advisor, and NLP keyword matcher built on Next.js 15 App Router & Firebase.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <Cpu className="w-3.5 h-3.5 text-violet-400" />
            <span>Powered by Google Gemini 1.5 & spaCy</span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Core Modules</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/upload" className="hover:text-violet-400 transition-colors">PDF & DOCX Parser</Link></li>
            <li><Link href="/analysis" className="hover:text-violet-400 transition-colors">ATS Scoring Engine</Link></li>
            <li><Link href="/analysis" className="hover:text-violet-400 transition-colors">Company Requirement Matcher</Link></li>
            <li><Link href="/analysis" className="hover:text-violet-400 transition-colors">Gemini AI Resume Advisor</Link></li>
            <li><Link href="/analysis" className="hover:text-violet-400 transition-colors">Role Predictor & Skill Gap</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Google Technologies</h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-teal-400" /> Google Gemini 1.5 API</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Firebase Authentication</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Cloud Firestore Database</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-indigo-400" /> Firebase Storage</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-rose-400" /> Google Cloud Run</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Single Codebase Tech Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "scikit-learn", "spaCy", "NLTK"].map((tech) => (
              <span key={tech} className="text-[11px] px-2 py-1 rounded bg-slate-800/80 border border-slate-700 text-slate-300 font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 AI Resume Analyzer. Built for High-Impact Technical Applications.</p>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <Link href="/" className="hover:text-slate-300">Privacy Policy</Link>          <Link href="/" className="hover:text-slate-300">Terms of Service</Link>
          <Link href="/" className="hover:text-slate-300">System Architecture</Link>
        </div>
      </div>
    </footer>
  );
}
