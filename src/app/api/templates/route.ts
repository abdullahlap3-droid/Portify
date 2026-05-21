import { NextResponse } from "next/server";
import { templates } from "@/lib/templates";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const category = params.get("category");
  const data = category && category !== "All" ? templates.filter((template) => template.category === category) : templates;
  return NextResponse.json({ templates: data, total: data.length });
}

export async function POST() {
  return NextResponse.json({ status: "PENDING", message: "Template submitted for review" }, { status: 201 });
}
