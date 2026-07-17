import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const data = await request.json();
    const required = ["name", "phone", "email", "pickup", "destination", "date", "time"];
    const missing = required.filter((key) => !String(data[key] || "").trim());
    if (missing.length) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }

    // Production note:
    // Connect this route to Resend, SendGrid, Postmark, or another email provider.
    // Do not expose private provider or Stax credentials in client-side code.
    console.log("Reserve D&J inquiry:", data);

    return NextResponse.json({
      ok: true,
      message:
        data.mode === "booking"
          ? "Your booking request was received. We will review the trip and contact you with the full fare and secure Stax payment instructions. The reservation is confirmed only after full payment."
          : "Your quote request was received. We will contact you with pricing and availability."
    });
  } catch {
    return NextResponse.json({ error: "Unable to submit the form. Please call (310) 730-9030." }, { status: 500 });
  }
}
