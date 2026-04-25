import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const bases = await prisma.knowledgeBase.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { documents: true } } },
  });
  return NextResponse.json({ bases });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    organizationId: string;
    name: string;
    description?: string;
  };
  const kb = await prisma.knowledgeBase.create({ data: body });
  return NextResponse.json({ knowledgeBase: kb });
}
