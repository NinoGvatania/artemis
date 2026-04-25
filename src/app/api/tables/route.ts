import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const tables = await prisma.spreadSheet.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json({ tables });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    organizationId: string;
    name: string;
    type: "google_sheets" | "csv";
    url?: string;
    data?: unknown;
  };
  const table = await prisma.spreadSheet.create({
    data: {
      organizationId: body.organizationId,
      name: body.name,
      type: body.type,
      url: body.url ?? null,
      data: (body.data as object | undefined) ?? undefined,
      lastSyncedAt: new Date(),
    },
  });
  return NextResponse.json({ table });
}
