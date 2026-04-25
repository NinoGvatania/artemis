import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { email, password, organizationName } = (await req.json()) as {
    email: string;
    password: string;
    organizationName?: string;
  };
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password required" }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  }

  const hashed = await bcrypt.hash(password, 10);
  const billingEnd = new Date();
  billingEnd.setMonth(billingEnd.getMonth() + 1);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
      organization: {
        create: {
          name: organizationName ?? email.split("@")[0],
          billingPeriodEnd: billingEnd,
        },
      },
    },
  });

  return NextResponse.json({ id: user.id, email: user.email });
}
