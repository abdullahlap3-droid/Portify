export async function POST(request: Request) {
  const body = await request.json().catch(() => ({ keywords: "", tone: "professional" }));
  const encoder = new TextEncoder();
  const bio = `I am a ${body.tone || "professional"} professional focused on ${body.keywords || "building thoughtful digital experiences"}. I combine practical execution with clear communication to create work that is useful, polished, and easy to trust.`;
  const stream = new ReadableStream({
    start(controller) {
      bio.split(" ").forEach((word, index) => {
        setTimeout(() => controller.enqueue(encoder.encode(`data: ${word} \n\n`)), index * 35);
      });
      setTimeout(() => controller.close(), bio.split(" ").length * 35 + 50);
    }
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache"
    }
  });
}
