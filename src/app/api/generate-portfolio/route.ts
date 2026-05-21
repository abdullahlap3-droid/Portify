import { NextResponse } from "next/server";
import { generatePortfolioHtml } from "@/lib/templateEngine";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const portfolioData = body?.portfolioData ?? body;
  if (!portfolioData?.name || !(portfolioData?.jobTitle || portfolioData?.role)) {
    return NextResponse.json({ error: "Missing required portfolio fields" }, { status: 400 });
  }
  const html = generatePortfolioHtml(portfolioData, body?.templateId ?? portfolioData.templateId);
  const portfolioId = `local_${Date.now()}`;
  return NextResponse.json({ html, portfolioId });
}
