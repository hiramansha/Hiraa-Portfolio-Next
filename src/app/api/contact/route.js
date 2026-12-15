import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    console.log("New Contact Submission:", { name, email, subject, message, date: new Date().toISOString() });

    return NextResponse.json({
      success: true,
      message: "Thank you! Your message has been received.",
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 500 }
    );
  }
}
