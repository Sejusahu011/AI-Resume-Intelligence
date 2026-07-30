import { NextRequest, NextResponse } from "next/server";
import { parseResumeText } from "@/lib/parser";
import { extractSkillsFromText } from "@/lib/nlp-engine";

export async function POST(req: NextRequest) {
  try {
    const { resumeText } = await req.json();

    if (!resumeText || typeof resumeText !== "string") {
      return NextResponse.json({ error: "Missing or invalid resumeText" }, { status: 400 });
    }

    const parsed = parseResumeText(resumeText);
    const skillCategories = extractSkillsFromText(resumeText);

    return NextResponse.json({
      success: true,
      parsed,
      skillCategories,
      wordCount: (resumeText.match(/\b\w+\b/g) || []).length,
      characterCount: resumeText.length,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Analysis failed", details: err?.message }, { status: 500 });
  }
}
