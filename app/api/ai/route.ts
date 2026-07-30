import { NextRequest, NextResponse } from "next/server";
import { generateGeminiFeedback } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { resumeText, targetRole, targetCompany } = await req.json();

    if (!resumeText) {
      return NextResponse.json({ error: "resumeText is required" }, { status: 400 });
    }

    const aiFeedback = await generateGeminiFeedback(
      resumeText,
      targetRole || "Full-Stack Engineer",
      targetCompany || "Google"
    );

    return NextResponse.json({
      success: true,
      aiFeedback,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Gemini AI processing failed", details: err?.message }, { status: 500 });
  }
}
