import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(_req: Request, { params }: { params: { id: string } }) {
  const dialog = await prisma.dialog.update({
    where: { id: params.id },
    data: { taskCompleted: true },
  });
  return NextResponse.json({ dialog });
}
