import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password, action } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      user: {
        uid: `user-${Date.now()}`,
        email,
        displayName: email.split("@")[0],
        photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Auth handler failed" }, { status: 500 });
  }
}
