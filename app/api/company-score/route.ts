import { NextRequest, NextResponse } from "next/server";
import { evaluateCompanyScores } from "@/lib/nlp-engine";

export async function POST(req: NextRequest) {
  try {
    const { resumeText } = await req.json();

    if (!resumeText) {
      return NextResponse.json({ error: "resumeText is required" }, { status: 400 });
    }

    const companyScores = evaluateCompanyScores(resumeText);

    return NextResponse.json({
      success: true,
      companyScores,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Company score evaluation failed", details: err?.message }, { status: 500 });
  }
}
