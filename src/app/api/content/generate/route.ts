import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = (await req.json()) as {
    organizationId: string;
    type: "image" | "video";
    prompt: string;
  };
  // Real implementation would dispatch to a generation provider — stub here.
  const item = await prisma.contentGeneration.create({
    data: {
      organizationId: body.organizationId,
      type: body.type,
      prompt: body.prompt,
      status: "queued",
    },
  });
  return NextResponse.json({ item });
}
