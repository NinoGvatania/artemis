import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { paused } = (await req.json()) as { paused: boolean };
  const dialog = await prisma.dialog.update({
    where: { id: params.id },
    data: { aiPaused: paused },
  });
  return NextResponse.json({ dialog });
}
