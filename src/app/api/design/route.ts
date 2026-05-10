import { NextRequest, NextResponse } from "next/server";

// Design system configuration accessible to Flutter app
const designSystem = {
  version: "1.0.0",
  colors: {
    primary: "#d71921", // Norwegian red
    navy: "#000814",
    accent: "#0ea5e9",
    success: "#22c55e",
    danger: "#ef4444",
  },
  typography: {
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, Segoe UI",
    heading: {
      size: 32,
      weight: 900,
    },
    body: {
      size: 16,
      weight: 400,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    full: 999,
  },
  features: {
    darkMode: true,
    glassUI: true,
    animations: true,
  },
};

export async function GET(request: NextRequest) {
  return NextResponse.json(designSystem);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate design updates
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid design configuration" },
        { status: 400 }
      );
    }

    // In production, save to database
    // For now, return success with merged config
    const updated = { ...designSystem, ...body };

    return NextResponse.json({
      success: true,
      data: updated,
      message: "Design configuration updated",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
