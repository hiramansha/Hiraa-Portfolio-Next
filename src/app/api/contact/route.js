import { NextResponse } from "next/server";
export async function POST(req) {
  try {
    const data = await req.json();
    console.log("NEW_PORTFOLIO_MESSAGE:", data);
    return NextResponse.json({ ok: true, message: "Saved successfully", receivedAt: new Date().toISOString() });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "Invalid data" }, { status: 400 });
  }
}
