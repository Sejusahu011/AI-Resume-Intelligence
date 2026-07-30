"use client";

import { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle, AlertCircle } from "lucide-react";

interface DragDropProps {
  onFileSelected: (file: File) => void;
}

export default function DragDropDropzone({ onFileSelected }: DragDropProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setFileName(file.name);
      onFileSelected(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileName(file.name);
      onFileSelected(file);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center space-y-3 ${
        isDragging
          ? "border-violet-500 bg-violet-500/10 scale-[1.01]"
          : fileName
          ? "border-emerald-500/50 bg-emerald-500/5"
          : "border-slate-800 hover:border-violet-500/50 hover:bg-slate-900/50"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        className="hidden"
        onChange={handleFileChange}
      />

      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform ${
          fileName
            ? "bg-emerald-500/20 text-emerald-400"
            : "bg-gradient-to-br from-violet-600/20 to-indigo-600/20 text-violet-400"
        }`}
      >
        {fileName ? <CheckCircle className="w-7 h-7" /> : <UploadCloud className="w-7 h-7" />}
      </div>

      <div className="space-y-1">
        {fileName ? (
          <>
            <p className="text-sm font-bold text-white flex items-center justify-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>{fileName}</span>
            </p>
            <p className="text-xs text-emerald-400 font-mono">File uploaded & ready for extraction</p>
          </>
        ) : (
          <>
            <p className="text-sm font-bold text-white">
              Drag & Drop your Resume here, or <span className="text-violet-400 hover:underline">Browse</span>
            </p>
            <p className="text-xs text-slate-400">Supports PDF, DOCX, and TXT files (Max size: 10MB)</p>
          </>
        )}
      </div>
    </div>
  );
}
