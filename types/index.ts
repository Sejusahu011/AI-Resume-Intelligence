// ============================================================
// Shared TypeScript Type Definitions — AI Resume Analyzer
// ============================================================

export interface AuthUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL?: string | null;
}

export interface ResumeAnalysisPayload {
  resumeText: string;
  targetCompany: string;
  targetRole: string;
  fileName?: string;
}

export interface ParsedResume {
  text: string;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  github: string | null;
  sections: {
    summary?: string;
    experience?: string;
    education?: string;
    skills?: string;
    projects?: string;
  };
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ResumeAnalysisResult {
  id?: string;
  date?: string;
  fileName?: string;
  targetCompany: string;
  targetRole: string;
  resumeText: string;
  parsedResume?: ParsedResume;
  skillCategories?: SkillCategory[];
  atsBreakdown?: import("@/lib/ats").ATSScoreBreakdown;
  companyScores?: import("@/lib/nlp-engine").CompanyScoreMatch[];
  roleRecommendations?: import("@/lib/nlp-engine").RoleRecommendation[];
  aiFeedback?: import("@/lib/gemini").AIAnalysisResult;
}

export interface HistoryRecord {
  id: string;
  date: string;
  fileName: string;
  targetRole: string;
  targetCompany: string;
  atsScore: number;
  topRoleMatch: string;
}

export type CompanyName =
  | "Google"
  | "Microsoft"
  | "Amazon"
  | "Meta"
  | "TCS"
  | "Infosys"
  | "Accenture"
  | "Apple"
  | "Netflix";

export type JobRole =
  | "Full-Stack Engineer"
  | "AI / ML Engineer"
  | "Cloud & DevOps Architect"
  | "Data Scientist";

export type ScoreLabel = "Excellent" | "Good" | "Average" | "Needs Improvement";

export interface ScoreTheme {
  text: string;
  bg: string;
  border: string;
  label: ScoreLabel;
}

export interface NavLink {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}
