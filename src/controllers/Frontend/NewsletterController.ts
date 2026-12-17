import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";

import NewsLetter from "@/models/NewsLetter";
import { sendTemplateMail } from "@/lib/email";
import dbConnect from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const body = await req.json();
    const email = body.email?.trim()?.toLowerCase();

    // Check email is provided
    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required",
        },
        { status: 400 },
      );
    }

    // Basic email format validation
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address",
        },
        { status: 400 },
      );
    }

    // Extract email domain
    const emailDomain = email.split("@")[1];

    if (!emailDomain || !emailDomain.includes(".")) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email domain",
        },
        { status: 400 },
      );
    }

    // Check whether the domain has MX records
    try {
      const mxRecords = await dns.resolveMx(emailDomain);

      if (!mxRecords || mxRecords.length === 0) {
        return NextResponse.json(
          {
            success: false,
            message: "Please enter a valid email domain",
          },
          { status: 400 },
        );
      }
    } catch (error) {
      console.error("DNS MX lookup failed:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email domain",
        },
        { status: 400 },
      );
    }

    // Check if email already exists
    const existingEntry = await NewsLetter.findOne({ email });

    if (existingEntry) {
      return NextResponse.json(
        {
          success: false,
          message: "This email is already subscribed to the newsletter",
        },
        { status: 409 },
      );
    }

    // Create newsletter subscription
    const newSubscription = new NewsLetter({
      email,
    });

    await newSubscription.save();

    // Send notification email
    try {
      await sendTemplateMail({
        slug: "newletter",
        templateData: { email },
      });
    } catch (err: any) {
      console.error("Newsletter notification email failed:", err);
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for subscribing to our newsletter!",
    });
  } catch (err: any) {
    console.error("Newsletter subscription error:", err);

    return NextResponse.json(
      {
        success: false,
        error: err.message || "Failed to subscribe to newsletter",
      },
      { status: 500 },
    );
  }
}
