"use client";

import Link from "next/link";
import { Home, FileSearch } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center mx-auto">
        <FileSearch className="w-10 h-10 text-violet-400" />
      </div>
      <div className="space-y-2">
        <h1 className="text-6xl font-extrabold text-white">404</h1>
        <p className="text-xl font-semibold text-slate-300">Page Not Found</p>
        <p className="text-sm text-slate-400 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>
      <Link
        href="/"
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm shadow-lg hover:brightness-110 transition-all"
      >
        <Home className="w-4 h-4" />
        Back to Home
      </Link>
    </div>
  );
}
