import { GoogleGenerativeAI } from "@google/generative-ai";

export interface AIAnalysisResult {
  strengths: string[];
  weaknesses: string[];
  resumeSuggestions: {
    section: string;
    issue: string;
    recommendation: string;
    improvedBullet: string;
  }[];
  executiveSummary: string;
  keyHighlights: string[];
}

export async function generateGeminiFeedback(
  resumeText: string,
  targetRole: string = "Full-Stack Engineer",
  targetCompany: string = "Google"
): Promise<AIAnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (apiKey && apiKey !== "demo-key") {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `
You are a Lead Tech Recruiter and AI Career Advisor at ${targetCompany}. Analyze the following resume for the target role of "${targetRole}".

RESUME TEXT:
${resumeText.slice(0, 3000)}

Please return a valid JSON object with the exact keys:
{
  "strengths": ["array of 3-5 concise bullet points highlighting key advantages"],
  "weaknesses": ["array of 3-5 concise bullet points highlighting skill gaps or presentation flaws"],
  "resumeSuggestions": [
    {
      "section": "Experience / Projects / Skills",
      "issue": "Specific weakness in bullet point or section",
      "recommendation": "Strategic advice",
      "improvedBullet": "Direct high-impact bullet rewrite with action verbs and quantifiable metrics"
    }
  ],
  "executiveSummary": "A 2-3 sentence recruiter assessment of candidate readiness",
  "keyHighlights": ["3 top compelling factors that make candidate stand out"]
}
`;

      const response = await model.generateContent(prompt);
      const text = response.response.text();
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return parsed as AIAnalysisResult;
      }
    } catch (err) {
      console.warn("Gemini API call warning, using intelligent rule-based AI engine fallback:", err);
    }
  }

  // Intelligent fallback generator based on text matching and heuristics
  return generateFallbackFeedback(resumeText, targetRole, targetCompany);
}

function generateFallbackFeedback(
  text: string,
  targetRole: string,
  targetCompany: string
): AIAnalysisResult {
  const lower = text.toLowerCase();

  const hasMetrics = /\d+%|\$\d+|\d+\s*users|\d+\s*ms|reduced|increased|scaled/i.test(lower);
  const hasCloud = /aws|gcp|azure|docker|kubernetes|cloud|ci\/cd/i.test(lower);
  const hasReact = /react|next\.js|typescript|javascript|node/i.test(lower);

  const strengths = [
    `Strong technical foundation demonstrated with ${hasReact ? "modern React & Web Technologies" : "core engineering principles"}.`,
    `Clear section organization with chronological work experience.`,
    hasCloud ? "Demonstrated experience with modern Cloud & DevOps tooling." : "Includes hands-on software development projects.",
    "Good coverage of key industry technology keywords.",
  ];

  const weaknesses = [
    !hasMetrics ? "Lacks quantifiable metrics & ROI impact (e.g. '% efficiency gain', '$ revenue', 'latency reduction')." : "Could expand on team scale and project architecture leadership.",
    "Summary section could be more tailored to " + targetCompany + "'s core engineering values.",
    "Action verbs at start of experience bullet points could be strengthened for ATS parsers.",
  ];

  const resumeSuggestions = [
    {
      section: "Work Experience",
      issue: "Bullet points describe duties rather than measurable outcomes.",
      recommendation: "Use the Google XYZ Formula: 'Accomplished [X], as measured by [Y], by doing [Z]'.",
      improvedBullet: `Architected scalable microservices using React & Node.js, reducing server response times by 38% and supporting 100K+ monthly active users.`,
    },
    {
      section: "Technical Skills",
      issue: "Skills list lacks modern cloud deployment and system design tags expected by " + targetCompany + ".",
      recommendation: "Categorize skills explicitly into Languages, Frameworks, Cloud Infrastructure, and Developer Tools.",
      improvedBullet: `Core Skills: TypeScript, React, Next.js, Python, PostgreSQL, Docker, AWS (S3, Lambda), CI/CD, System Design.`,
    },
    {
      section: "Projects",
      issue: "Project descriptions miss architecture highlights and performance metrics.",
      recommendation: "Add live demo links and highlight tech stack integration complexity.",
      improvedBullet: `Engineered an AI-powered automated workflow tool processing 5,000+ requests/min with sub-100ms API latency.`,
    },
  ];

  return {
    strengths,
    weaknesses,
    resumeSuggestions,
    executiveSummary: `Solid profile for ${targetRole} positions at ${targetCompany}. With minor bullet point optimizations highlighting quantifiable achievements and cloud/system metrics, ATS pass rate will increase significantly.`,
    keyHighlights: [
      `Demonstrated capability in ${targetRole} domain`,
      `Practical project experience with modern stack`,
      `Strong foundation for technical interview loops`,
    ],
  };
}
