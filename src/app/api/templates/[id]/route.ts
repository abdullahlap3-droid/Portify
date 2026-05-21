import { NextResponse } from "next/server";
import { getTemplate } from "@/lib/templates";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const template = getTemplate(params.id);
  return template ? NextResponse.json(template) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
