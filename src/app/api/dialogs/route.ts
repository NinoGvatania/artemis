import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const channelId = url.searchParams.get("channelId");
  const status = url.searchParams.get("status") as "ACTIVE" | "CLOSED" | "ARCHIVED" | null;

  const dialogs = await prisma.dialog.findMany({
    where: {
      ...(channelId ? { channelId } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: { lastMessageAt: "desc" },
    include: { channel: { select: { name: true, type: true } } },
    take: 100,
  });
  return NextResponse.json({ dialogs });
}
