import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/mailer";

type RequestBody = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    await sendContactEmail({ name, email, phone, message });

    return NextResponse.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact form send failed:", error);
    return NextResponse.json(
      { message: "We could not send your message right now. Please try again later." },
      { status: 500 },
    );
  }
}
