import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const messages = await prisma.message.findMany({
    where: { dialogId: params.id },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json({ messages });
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const body = (await req.json()) as { content: string; operatorId?: string };
  const message = await prisma.message.create({
    data: {
      dialogId: params.id,
      content: body.content,
      role: "OPERATOR",
      operatorId: body.operatorId ?? null,
    },
  });
  await prisma.dialog.update({
    where: { id: params.id },
    data: { lastMessageAt: new Date() },
  });
  return NextResponse.json({ message });
}
