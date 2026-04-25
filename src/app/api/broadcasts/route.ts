import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const broadcasts = await prisma.broadcast.findMany({ orderBy: { id: "desc" } });
  return NextResponse.json({ broadcasts });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    organizationId: string;
    channelId?: string;
    message?: string;
    aiGenerated?: boolean;
    delayFromMinutes?: number;
    delayToMinutes?: number;
  };
  const broadcast = await prisma.broadcast.create({
    data: {
      organizationId: body.organizationId,
      channelId: body.channelId ?? null,
      message: body.message ?? null,
      aiGenerated: body.aiGenerated ?? false,
      delayFromMinutes: body.delayFromMinutes ?? 0,
      delayToMinutes: body.delayToMinutes ?? 0,
    },
  });
  return NextResponse.json({ broadcast });
}
