import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { Plan } from "@prisma/client";

const LIMITS: Record<Plan, number> = {
  FREE: 100,
  START: 1500,
  BUSINESS: 3000,
  ENTERPRISE: 10000,
};

export async function POST(req: Request) {
  const { organizationId, plan } = (await req.json()) as {
    organizationId: string;
    plan: Plan;
  };
  const org = await prisma.organization.update({
    where: { id: organizationId },
    data: { plan, messagesLimit: LIMITS[plan] },
  });
  return NextResponse.json({ organization: org });
}
