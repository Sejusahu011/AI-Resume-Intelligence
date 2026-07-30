export interface CompanyScoreMatch {
  company: string;
  logoUrl?: string;
  matchScore: number;
  requiredSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  verdict: "High Match" | "Moderate Match" | "Low Match";
}

export interface RoleRecommendation {
  role: string;
  matchPercentage: number;
  description: string;
  matchedSkills: string[];
  missingSkills: string[];
  growthPath: string[];
}

export const SKILL_TAXONOMY: Record<string, string[]> = {
  Frontend: [
    "react", "next.js", "typescript", "javascript", "tailwind css", "html5", "css3",
    "redux", "vue.js", "angular", "webpack", "vite", "framer motion", "shadcn", "ui/ux"
  ],
  Backend: [
    "node.js", "express", "python", "fastapi", "django", "flask", "java", "spring boot",
    "golang", "postgresql", "mongodb", "redis", "graphql", "rest api", "sql", "prisma"
  ],
  AI_ML: [
    "python", "tensorflow", "pytorch", "scikit-learn", "spacy", "nltk", "huggingface",
    "transformers", "llm", "langchain", "openai", "gemini api", "nlp", "computer vision", "pandas", "numpy"
  ],
  Cloud_DevOps: [
    "aws", "google cloud", "gcp", "azure", "docker", "kubernetes", "terraform",
    "ci/cd", "github actions", "firebase", "serverless", "nginx", "linux", "cloud run"
  ],
  Data_Engineering: [
    "spark", "kafka", "hadoop", "airflow", "bigquery", "snowflake", "sql",
    "data modeling", "etl", "python", "databricks"
  ],
  Management: [
    "agile", "scrum", "jira", "product management", "stakeholder management",
    "system architecture", "leadership", "cross-functional teams"
  ]
};

export const COMPANY_PROFILES: { name: string; required: string[]; weight: number }[] = [
  {
    name: "Google",
    required: ["python", "system design", "data structures", "gcp", "go", "c++", "kubernetes", "tensorflow"],
    weight: 0.9,
  },
  {
    name: "Microsoft",
    required: ["c#", ".net", "azure", "typescript", "react", "sql", "system architecture", "ci/cd"],
    weight: 0.88,
  },
  {
    name: "Amazon",
    required: ["aws", "java", "distributed systems", "dynamodb", "microservices", "python", "docker"],
    weight: 0.87,
  },
  {
    name: "Meta",
    required: ["react", "graphql", "python", "c++", "system design", "machine learning", "pytorch"],
    weight: 0.9,
  },
  {
    name: "TCS",
    required: ["java", "sql", "spring boot", "python", "html5", "css3", "agile", "git"],
    weight: 0.8,
  },
  {
    name: "Infosys",
    required: ["java", "python", "cloud", "sql", "rest api", "angular", "react", "microservices"],
    weight: 0.8,
  },
  {
    name: "Accenture",
    required: ["cloud", "azure", "aws", "salesforce", "python", "sql", "jira", "devops"],
    weight: 0.8,
  },
];

export const ROLE_PROFILES = [
  {
    role: "Full-Stack Engineer",
    skills: ["react", "typescript", "node.js", "next.js", "postgresql", "tailwind css", "rest api", "git", "docker"],
    description: "Build end-to-end modern web applications with client-side UI and server API architectures.",
    growthPath: ["Senior Full-Stack Engineer", "Staff Engineer", "Solutions Architect"],
  },
  {
    role: "AI / ML Engineer",
    skills: ["python", "pytorch", "tensorflow", "scikit-learn", "nlp", "llm", "spacy", "pandas", "fastapi"],
    description: "Design and deploy machine learning models, LLM pipelines, and NLP feature extractions.",
    growthPath: ["Senior AI Research Engineer", "Lead ML Architect", "Head of AI Product"],
  },
  {
    role: "Cloud & DevOps Architect",
    skills: ["aws", "gcp", "docker", "kubernetes", "terraform", "ci/cd", "linux", "cloud run", "firebase"],
    description: "Automate continuous integration, container orchestration, and cloud infrastructure scale.",
    growthPath: ["Senior DevOps Lead", "Principal Cloud Architect", "VP of Infrastructure"],
  },
  {
    role: "Data Scientist",
    skills: ["python", "sql", "pandas", "numpy", "scikit-learn", "tableau", "bigquery", "nltk", "statistics"],
    description: "Transform complex unstructured datasets into actionable business insight and predictive models.",
    growthPath: ["Senior Data Scientist", "Principal Analytics Lead", "Chief Data Officer"],
  },
];

export function extractSkillsFromText(text: string): { category: string; skills: string[] }[] {
  const lowerText = text.toLowerCase();
  const results: { category: string; skills: string[] }[] = [];

  Object.entries(SKILL_TAXONOMY).forEach(([category, skillList]) => {
    const found = skillList.filter((skill) => lowerText.includes(skill.toLowerCase()));
    if (found.length > 0) {
      results.push({ category, skills: found });
    }
  });

  return results;
}

// Simulates TF-IDF Cosine Similarity calculation
export function calculateCosineSimilarity(str1: string, str2: string): number {
  const words1 = str1.toLowerCase().match(/\b[a-z0-9+#.-]+\b/g) || [];
  const words2 = str2.toLowerCase().match(/\b[a-z0-9+#.-]+\b/g) || [];

  const freq1: Record<string, number> = {};
  const freq2: Record<string, number> = {};

  words1.forEach((w) => (freq1[w] = (freq1[w] || 0) + 1));
  words2.forEach((w) => (freq2[w] = (freq2[w] || 0) + 1));

  const allWords = Array.from(new Set([...words1, ...words2]));

  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;

  allWords.forEach((w) => {
    const v1 = freq1[w] || 0;
    const v2 = freq2[w] || 0;
    dotProduct += v1 * v2;
    norm1 += v1 * v1;
    norm2 += v2 * v2;
  });

  if (norm1 === 0 || norm2 === 0) return 0;
  return Math.round((dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2))) * 100);
}

export function evaluateCompanyScores(resumeText: string): CompanyScoreMatch[] {
  const lower = resumeText.toLowerCase();

  return COMPANY_PROFILES.map((company) => {
    const matched = company.required.filter((skill) => lower.includes(skill));
    const missing = company.required.filter((skill) => !lower.includes(skill));

    const skillRatio = matched.length / company.required.length;

    const tfidfSimilarity = calculateCosineSimilarity(resumeText, company.required.join(" "));
    const matchScore = Math.min(98, Math.max(35, Math.round(skillRatio * 70 + tfidfSimilarity * 0.3)));

    let verdict: CompanyScoreMatch["verdict"] = "Low Match";
    if (matchScore >= 75) verdict = "High Match";
    else if (matchScore >= 55) verdict = "Moderate Match";

    return {
      company: company.name,
      matchScore,
      requiredSkills: company.required,
      matchedSkills: matched,
      missingSkills: missing,
      verdict,
    };
  });
}

export function predictBestFitRoles(resumeText: string): RoleRecommendation[] {
  const lower = resumeText.toLowerCase();

  const evaluated = ROLE_PROFILES.map((roleDef) => {
    const matched = roleDef.skills.filter((skill) => lower.includes(skill));
    const missing = roleDef.skills.filter((skill) => !lower.includes(skill));

    const matchPercentage = Math.min(99, Math.max(40, Math.round((matched.length / roleDef.skills.length) * 100)));

    return {
      role: roleDef.role,
      matchPercentage,
      description: roleDef.description,
      matchedSkills: matched,
      missingSkills: missing,
      growthPath: roleDef.growthPath,
    };
  });

  return evaluated.sort((a, b) => b.matchPercentage - a.matchPercentage);
}
