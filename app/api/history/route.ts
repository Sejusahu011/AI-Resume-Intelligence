import { NextRequest, NextResponse } from "next/server";

// In-memory server side fallback cache for instant history retrieval
let historyStore: any[] = [
  {
    id: "hist-101",
    date: "2026-07-28T14:30:00.000Z",
    fileName: "Software_Engineer_Resume.pdf",
    targetRole: "Full-Stack Engineer",
    targetCompany: "Google",
    atsScore: 84,
    topRoleMatch: "Full-Stack Engineer (92%)",
  },
  {
    id: "hist-102",
    date: "2026-07-25T11:15:00.000Z",
    fileName: "Data_Scientist_CV.docx",
    targetRole: "AI / ML Engineer",
    targetCompany: "Microsoft",
    atsScore: 78,
    topRoleMatch: "AI / ML Engineer (88%)",
  },
];

export async function GET() {
  return NextResponse.json({ success: true, history: historyStore });
}

export async function POST(req: NextRequest) {
  try {
    const item = await req.json();
    const newItem = {
      id: `hist-${Date.now()}`,
      date: new Date().toISOString(),
      ...item,
    };
    historyStore.unshift(newItem);
    return NextResponse.json({ success: true, item: newItem });
  } catch (err: any) {
    return NextResponse.json({ error: "Failed to save history" }, { status: 500 });
  }
}
