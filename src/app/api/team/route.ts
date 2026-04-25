import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const organizationId = url.searchParams.get("organizationId");
  if (!organizationId) {
    return NextResponse.json({ error: "organizationId required" }, { status: 400 });
  }
  const members = await prisma.user.findMany({
    where: { organizationId },
    select: { id: true, email: true, name: true, role: true, createdAt: true },
  });
  return NextResponse.json({ members });
}
