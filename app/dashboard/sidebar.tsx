"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UploadCloud,
  FileCheck2,
  History,
  User,
  Settings,
  Sparkles,
  Award
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Upload Resume", href: "/upload", icon: UploadCloud },
    { name: "Analysis Dashboard", href: "/analysis", icon: FileCheck2 },
    { name: "Analysis History", href: "/history", icon: History },
    { name: "User Profile", href: "/profile", icon: User },
    { name: "Settings & Keys", href: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 p-4 min-h-[calc(100vh-4rem)] flex flex-col justify-between">
      <div className="space-y-6">
        <div className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-slate-500 flex items-center justify-between">
          <span>Main Navigation</span>
          <Award className="w-3.5 h-3.5 text-violet-400" />
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all",
                  isActive
                    ? "bg-violet-600/20 text-violet-300 border border-violet-500/30 shadow-md"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Gemini AI Card in Sidebar */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-900/40 via-slate-900 to-indigo-900/40 border border-violet-500/30 space-y-2">
        <div className="flex items-center gap-2 text-violet-300 text-xs font-bold">
          <Sparkles className="w-4 h-4 text-violet-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span>Google Gemini API</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          AI Resume Advisor is active with real-time strengths, weakness detection, and bullet point optimizer.
        </p>
      </div>
    </aside>
  );
}
