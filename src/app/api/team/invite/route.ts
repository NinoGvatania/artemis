import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import type { Role } from "@prisma/client";

export async function POST(req: Request) {
  const { organizationId, email, role } = (await req.json()) as {
    organizationId: string;
    email: string;
    role: Role;
  };
  const tempPassword = await bcrypt.hash(crypto.randomUUID(), 10);
  const user = await prisma.user.create({
    data: {
      email,
      role,
      password: tempPassword,
      organizationId,
    },
  });
  // Real impl would send an email with a magic link.
  return NextResponse.json({ user: { id: user.id, email: user.email } });
}
