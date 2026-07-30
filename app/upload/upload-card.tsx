"use client";

import { useState } from "react";
import DragDropDropzone from "./drag-drop";
import { Sparkles, Building2, User, FileText, ArrowRight } from "lucide-react";

interface UploadCardProps {
  onStartAnalysis: (payload: { text: string; file: File | null; targetCompany: string; targetRole: string }) => void;
}

export default function UploadCard({ onStartAnalysis }: UploadCardProps) {
  const [activeTab, setActiveTab] = useState<"file" | "paste">("file");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState("");
  const [targetCompany, setTargetCompany] = useState("Google");
  const [targetRole, setTargetRole] = useState("Full-Stack Engineer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let textToAnalyze = pastedText;

    if (activeTab === "file" && selectedFile) {
      textToAnalyze = `Uploaded Resume File: ${selectedFile.name}`;
    }

    onStartAnalysis({
      text: textToAnalyze,
      file: selectedFile,
      targetCompany,
      targetRole,
    });
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-violet-500/30 shadow-2xl space-y-6">
      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab("file")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "file"
                ? "bg-violet-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Upload PDF / DOCX
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("paste")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "paste"
                ? "bg-violet-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Paste Resume Text
          </button>
        </div>

        <span className="text-xs font-mono text-slate-400 hidden sm:block">Zero-Code Extraction</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {activeTab === "file" ? (
          <DragDropDropzone onFileSelected={(file) => setSelectedFile(file)} />
        ) : (
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
              <span>Paste Resume Content</span>
              <span className="text-violet-400 font-mono">{pastedText.length} characters</span>
            </label>
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              rows={9}
              placeholder="Paste your full resume text here (Summary, Work Experience, Technical Skills, Education, Projects)..."
              className="w-full bg-slate-950 text-slate-200 text-xs font-mono p-4 rounded-xl border border-slate-800 focus:border-violet-500 focus:outline-none resize-none leading-relaxed"
            />
          </div>
        )}

        {/* Target Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-violet-400" />
              Target Company
            </label>
            <select
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="w-full bg-slate-900 text-slate-200 text-xs p-2.5 rounded-xl border border-slate-800 focus:border-violet-500"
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
            <label className="text-xs font-medium text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-teal-400" />
              Target Job Role
            </label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full bg-slate-900 text-slate-200 text-xs p-2.5 rounded-xl border border-slate-800 focus:border-violet-500"
            >
              <option value="Full-Stack Engineer">Full-Stack Engineer</option>
              <option value="AI / ML Engineer">AI / ML Engineer</option>
              <option value="Cloud & DevOps Architect">Cloud & DevOps Architect</option>
              <option value="Data Scientist">Data Scientist</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-teal-500 text-white font-bold text-sm shadow-xl shadow-violet-600/30 hover:brightness-110 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          <span>Launch AI Resume Analyzer</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
