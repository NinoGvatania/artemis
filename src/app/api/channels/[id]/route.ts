import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const body = (await req.json()) as Record<string, unknown>;
  const channel = await prisma.channel.update({
    where: { id: params.id },
    data: body,
  });
  return NextResponse.json({ channel });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  await prisma.channel.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
