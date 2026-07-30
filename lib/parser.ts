export interface ParsedResumeData {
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

export async function parseResumeBuffer(
  buffer: Buffer,
  fileType: "pdf" | "docx" | "txt"
): Promise<ParsedResumeData> {
  let rawText = "";

  if (fileType === "pdf") {
    try {
      const pdfParse = require("pdf-parse");
      const pdfData = await pdfParse(buffer);
      rawText = pdfData.text || "";
    } catch (e) {
      console.warn("PDF parsing fallback to string decode:", e);
      rawText = buffer.toString("utf-8").replace(/[^\x20-\x7E\n\r\t]/g, " ");
    }
  } else if (fileType === "docx") {
    rawText = buffer.toString("utf-8").replace(/<[^>]+>/g, " ");
  } else {
    rawText = buffer.toString("utf-8");
  }

  return parseResumeText(rawText);
}

export function parseResumeText(text: string): ParsedResumeData {
  const cleanText = text.replace(/\r\n/g, "\n").trim();

  // Extract contact info via RegEx
  const emailMatch = cleanText.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/);
  const phoneMatch = cleanText.match(/(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
  const linkedinMatch = cleanText.match(/linkedin\.com\/in\/[A-Za-z0-9_-]+/i);
  const githubMatch = cleanText.match(/github\.com\/[A-Za-z0-9_-]+/i);

  // Extract common sections
  const sections: ParsedResumeData["sections"] = {};

  const lines = cleanText.split("\n");
  let currentSection = "summary";
  let sectionContent: Record<string, string[]> = {
    summary: [],
    experience: [],
    education: [],
    skills: [],
    projects: [],
  };

  lines.forEach((line) => {
    const trimmed = line.trim().toLowerCase();
    if (trimmed.includes("experience") || trimmed.includes("employment")) {
      currentSection = "experience";
    } else if (trimmed.includes("education") || trimmed.includes("university")) {
      currentSection = "education";
    } else if (trimmed.includes("skills") || trimmed.includes("technologies")) {
      currentSection = "skills";
    } else if (trimmed.includes("projects") || trimmed.includes("portfolio")) {
      currentSection = "projects";
    } else {
      if (!sectionContent[currentSection]) sectionContent[currentSection] = [];
      sectionContent[currentSection].push(line);
    }
  });

  Object.keys(sectionContent).forEach((key) => {
    (sections as any)[key] = sectionContent[key].join("\n").trim();
  });

  return {
    text: cleanText,
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    linkedin: linkedinMatch ? linkedinMatch[0] : null,
    github: githubMatch ? githubMatch[0] : null,
    sections,
  };
}
