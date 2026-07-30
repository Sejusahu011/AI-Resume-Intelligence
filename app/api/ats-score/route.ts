import { NextRequest, NextResponse } from "next/server";
import { calculateATSScore } from "@/lib/ats";

export async function POST(req: NextRequest) {
  try {
    const { resumeText, targetKeywords } = await req.json();

    if (!resumeText) {
      return NextResponse.json({ error: "resumeText parameter is required" }, { status: 400 });
    }

    const keywords = Array.isArray(targetKeywords) ? targetKeywords : undefined;
    const atsScore = calculateATSScore(resumeText, keywords);

    return NextResponse.json({
      success: true,
      atsScore,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "ATS score calculation failed", details: err?.message }, { status: 500 });
  }
}
