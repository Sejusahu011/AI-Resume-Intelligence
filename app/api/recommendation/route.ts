import { NextRequest, NextResponse } from "next/server";
import { predictBestFitRoles } from "@/lib/nlp-engine";

export async function POST(req: NextRequest) {
  try {
    const { resumeText } = await req.json();

    if (!resumeText) {
      return NextResponse.json({ error: "resumeText is required" }, { status: 400 });
    }

    const recommendations = predictBestFitRoles(resumeText);

    return NextResponse.json({
      success: true,
      recommendations,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Role recommendation failed", details: err?.message }, { status: 500 });
  }
}
