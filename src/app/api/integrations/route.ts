import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma, type IntegrationType } from "@prisma/client";

export async function GET() {
  const integrations = await prisma.integration.findMany();
  return NextResponse.json({ integrations });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    organizationId: string;
    type: IntegrationType;
    config: Record<string, unknown>;
  };
  const integration = await prisma.integration.create({
    data: {
      organizationId: body.organizationId,
      type: body.type,
      config: body.config as Prisma.InputJsonValue,
    },
  });
  return NextResponse.json({ integration });
}
