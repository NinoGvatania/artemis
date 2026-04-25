import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(_req: Request, { params }: { params: { id: string } }) {
  const cur = await prisma.spreadSheet.findUnique({ where: { id: params.id } });
  if (!cur) return NextResponse.json({ error: "not found" }, { status: 404 });
  const table = await prisma.spreadSheet.update({
    where: { id: params.id },
    data: { active: !cur.active },
  });
  return NextResponse.json({ table });
}
