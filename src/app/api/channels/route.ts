import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma, type ChannelType } from "@prisma/client";

export async function GET() {
  const channels = await prisma.channel.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json({ channels });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    organizationId: string;
    type: ChannelType;
    name: string;
    config?: Record<string, unknown>;
    agentName?: string;
    systemPrompt?: string;
    knowledgeBaseId?: string;
  };
  const channel = await prisma.channel.create({
    data: {
      organizationId: body.organizationId,
      type: body.type,
      name: body.name,
      config: (body.config ?? {}) as Prisma.InputJsonValue,
      agentName: body.agentName,
      systemPrompt: body.systemPrompt,
      knowledgeBaseId: body.knowledgeBaseId,
    },
  });
  return NextResponse.json({ channel });
}
