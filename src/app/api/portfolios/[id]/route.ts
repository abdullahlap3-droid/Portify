import { NextResponse } from "next/server";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, data: null });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, data: await request.json() });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, deleted: true });
}
