import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request){
  const { percent } = await req.json();
  const capAED = percent === 10 ? 500 : 200;
  const code = `PASA${percent}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
  const expiresAt = new Date(Date.now() + 7*24*60*60*1000);
  await prisma.discountCode.create({ data: { code, percent, capAED, expiresAt } });
  return NextResponse.json({ code });
}
