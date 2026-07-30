"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, FileText, BarChart3, History, Shield, User, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Landing", href: "/" },
    { name: "Upload Resume", href: "/upload", icon: FileText },
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Analysis", href: "/analysis", icon: Sparkles },
    { name: "History", href: "/history", icon: History },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-teal-400 flex items-center justify-center shadow-lg shadow-violet-500/25 group-hover:scale-105 transition-transform duration-200">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
              ResumeAI <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">Pro</span>
            </span>
            <span className="text-[10px] text-slate-400 tracking-wider font-mono uppercase">LLM + NLP + Zero-Code</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2",
                  isActive
                    ? "bg-violet-500/15 text-violet-300 border border-violet-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                )}
              >
                {link.icon && <link.icon className="w-4 h-4" />}
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <Link
            href="/settings"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            title="Settings & API Key"
          >
            <Shield className="w-5 h-5" />
          </Link>
          
          <Link
            href="/login"
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800 transition-all border border-slate-700"
          >
            <User className="w-4 h-4" />
            Sign In
          </Link>

          <Link
            href="/upload"
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 transition-all shadow-md shadow-violet-500/20 hover:shadow-violet-500/35 active:scale-95"
          >
            <span>Analyze Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
