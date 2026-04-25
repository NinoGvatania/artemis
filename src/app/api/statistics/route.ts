import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const period = url.searchParams.get("period") ?? "7d";
  const organizationId = url.searchParams.get("organizationId");

  if (!organizationId) {
    return NextResponse.json({ error: "organizationId required" }, { status: 400 });
  }

  const since = new Date();
  if (period === "24h") since.setHours(since.getHours() - 24);
  else if (period === "7d") since.setDate(since.getDate() - 7);
  else if (period === "30d") since.setDate(since.getDate() - 30);
  else since.setMonth(since.getMonth() - 12);

  const [totalMessages, aiMessages, totalDialogs, completed] = await Promise.all([
    prisma.message.count({
      where: { dialog: { organizationId }, createdAt: { gte: since } },
    }),
    prisma.message.count({
      where: { dialog: { organizationId }, createdAt: { gte: since }, role: "AI" },
    }),
    prisma.dialog.count({ where: { organizationId, createdAt: { gte: since } } }),
    prisma.dialog.count({
      where: { organizationId, createdAt: { gte: since }, taskCompleted: true },
    }),
  ]);

  const completedPct = totalDialogs ? Math.round((completed / totalDialogs) * 100) : 0;

  return NextResponse.json({
    period,
    metrics: {
      sentTotal: totalMessages,
      sentAi: aiMessages,
      humanDialogs: 0,
      totalDialogs,
      broadcastsSent: 0,
      broadcastsAi: 0,
      completed,
      completedPct,
    },
  });
}
