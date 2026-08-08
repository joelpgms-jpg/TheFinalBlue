import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { Registration } from "@/models/Registration";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await connectToDatabase();

    const email = (body.personal?.email || "").toLowerCase();
    if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });

    const exists = await Registration.findOne({ emailLower: email });
    if (exists) {
      return NextResponse.json({ error: "An entry with this email already exists." }, { status: 409 });
    }

    const doc = new Registration({
      personal: body.personal,
      idea: body.idea,
      confirmation: body.confirmation === true,
      emailLower: email
    });

    await doc.save();

    return NextResponse.json({ success: true, id: doc._id }, { status: 201 });
  } catch (err: any) {
    console.error("Registration error:", err);
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}