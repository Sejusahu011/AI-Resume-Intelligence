import { NextRequest, NextResponse } from "next/server";
import { parseResumeBuffer, parseResumeText } from "@/lib/parser";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;
      const textInput = formData.get("text") as string | null;

      if (textInput && textInput.trim().length > 0) {
        const parsed = parseResumeText(textInput);
        return NextResponse.json({ success: true, fileType: "text", parsed });
      }

      if (!file) {
        return NextResponse.json({ error: "No file or text provided" }, { status: 400 });
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const fileName = file.name.toLowerCase();
      const fileType = fileName.endsWith(".pdf")
        ? "pdf"
        : fileName.endsWith(".docx")
        ? "docx"
        : "txt";

      const parsed = await parseResumeBuffer(buffer, fileType);
      return NextResponse.json({
        success: true,
        fileName: file.name,
        fileType,
        parsed,
      });
    } else {
      const body = await req.json();
      const text = body.text || "";
      if (!text.trim()) {
        return NextResponse.json({ error: "Text content is empty" }, { status: 400 });
      }

      const parsed = parseResumeText(text);
      return NextResponse.json({ success: true, fileType: "text", parsed });
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to upload and parse resume", details: error?.message },
      { status: 500 }
    );
  }
}
