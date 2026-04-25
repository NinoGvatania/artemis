import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { chunkText } from "@/lib/rag";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const body = (await req.json()) as {
    name: string;
    type: string;
    url: string;
    content?: string;
  };
  const chunks = body.content ? chunkText(body.content) : null;
  const doc = await prisma.document.create({
    data: {
      knowledgeBaseId: params.id,
      name: body.name,
      type: body.type,
      url: body.url,
      content: body.content ?? null,
      chunks: chunks ? (chunks as unknown as object) : undefined,
    },
  });
  return NextResponse.json({ document: doc });
}
