import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ reviews: [], total: 0 });
}

export async function POST() {
  return NextResponse.json({ message: "Review created" }, { status: 201 });
}
