export interface ATSScoreBreakdown {
  overallScore: number;
  keywordScore: number;
  formattingScore: number;
  impactScore: number;
  readabilityScore: number;
  sectionsFound: { name: string; present: boolean }[];
  actionVerbsCount: number;
  quantifiableMetricsCount: number;
  wordCount: number;
  recommendations: string[];
}

const ACTION_VERBS = [
  "architected", "built", "created", "designed", "developed", "engineered",
  "implemented", "launched", "managed", "optimized", "orchestrated", "reduced",
  "scaled", "spearheaded", "transformed", "accelerated", "automated", "enhanced",
  "integrated", "pioneered", "refactored", "surpassed", "yielded"
];

const STANDARD_SECTIONS = [
  { key: "contact", name: "Contact Information", patterns: [/email/i, /phone|mobile|call/i, /linkedin/i, /github/i] },
  { key: "summary", name: "Professional Summary / Objective", patterns: [/summary/i, /objective/i, /about/i, /profile/i] },
  { key: "experience", name: "Work Experience / History", patterns: [/experience/i, /employment/i, /work/i, /history/i] },
  { key: "skills", name: "Technical Skills & Competencies", patterns: [/skills/i, /technologies/i, /expertise/i, /competencies/i] },
  { key: "education", name: "Education & Qualifications", patterns: [/education/i, /university/i, /degree/i, /academic/i] },
  { key: "projects", name: "Projects & Portfolio", patterns: [/projects/i, /portfolio/i, /accomplishments/i] },
];

export function calculateATSScore(
  resumeText: string,
  targetRoleKeywords: string[] = ["react", "typescript", "javascript", "node.js", "python", "api", "git", "sql"]
): ATSScoreBreakdown {
  const lowerText = resumeText.toLowerCase();
  const words = lowerText.match(/\b[a-z0-9+#.-]+\b/g) || [];
  const wordCount = words.length;

  // 1. Keyword Score (0-100)
  let matchedKeywords = 0;
  targetRoleKeywords.forEach((kw) => {
    if (lowerText.includes(kw.toLowerCase())) {
      matchedKeywords++;
    }
  });
  const keywordScore = targetRoleKeywords.length > 0
    ? Math.min(100, Math.round((matchedKeywords / targetRoleKeywords.length) * 100))
    : 75;

  // 2. Formatting & Section Completeness (0-100)
  const sectionsFound = STANDARD_SECTIONS.map((sec) => {
    const present = sec.patterns.some((pattern) => pattern.test(lowerText));
    return { name: sec.name, present };
  });

  const presentCount = sectionsFound.filter((s) => s.present).length;
  const formattingScore = Math.round((presentCount / STANDARD_SECTIONS.length) * 100);

  // 3. Impact & Action Verbs Score (0-100)
  let actionVerbsCount = 0;
  ACTION_VERBS.forEach((verb) => {
    const regex = new RegExp(`\\b${verb}\\b`, "gi");
    const matches = lowerText.match(regex);
    if (matches) actionVerbsCount += matches.length;
  });

  const metricsMatches = resumeText.match(/\d+%/g) || [];
  const dollarMatches = resumeText.match(/\$\d+/g) || [];
  const userMatches = resumeText.match(/\d+\s*(users|clients|customers|requests|ms|seconds|hours)/gi) || [];
  const quantifiableMetricsCount = metricsMatches.length + dollarMatches.length + userMatches.length;

  const impactScore = Math.min(100, Math.round((actionVerbsCount * 6) + (quantifiableMetricsCount * 12)));

  // 4. Readability & Length Score (0-100)
  let readabilityScore = 80;
  if (wordCount < 150) readabilityScore = 40;
  else if (wordCount >= 250 && wordCount <= 750) readabilityScore = 95;
  else if (wordCount > 1000) readabilityScore = 65;

  // Overall Weighted Score
  const overallScore = Math.round(
    keywordScore * 0.35 +
    formattingScore * 0.25 +
    impactScore * 0.25 +
    readabilityScore * 0.15
  );

  // Recommendations generator
  const recommendations: string[] = [];
  if (keywordScore < 70) {
    recommendations.push("Incorporate missing target role keywords explicitly into your Experience and Skills sections.");
  }
  if (presentCount < STANDARD_SECTIONS.length) {
    const missing = sectionsFound.filter((s) => !s.present).map((s) => s.name);
    recommendations.push(`Add missing essential sections: ${missing.join(", ")}.`);
  }
  if (quantifiableMetricsCount < 3) {
    recommendations.push("Quantify your achievements with numbers, percentages, or cost/time savings.");
  }
  if (actionVerbsCount < 5) {
    recommendations.push("Start experience bullet points with strong action verbs (e.g., Spearheaded, Architected, Reduced).");
  }

  return {
    overallScore,
    keywordScore,
    formattingScore,
    impactScore,
    readabilityScore,
    sectionsFound,
    actionVerbsCount,
    quantifiableMetricsCount,
    wordCount,
    recommendations,
  };
}
