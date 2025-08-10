import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { orderNo } from "@/lib/utils";
import { sendOrderEmail } from "@/lib/email";

const Item = z.object({ kind: z.enum(["course","gadget","machine","event"]), id: z.string(), title: z.string(), priceAED: z.number(), qty: z.number(), meta: z.string().optional() });
const Payload = z.object({ items: z.array(Item).min(1), subtotalAED: z.number().nonnegative(), customer: z.object({ name: z.string(), phone: z.string(), email: z.string().email(), address: z.string(), notes: z.string().optional() }) });

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Payload.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  const { items, subtotalAED, customer } = parsed.data;
  const ref = orderNo();
  await prisma.order.create({ data: { orderNo: ref, items, subtotalAED, customer } });
  const lines = items.map(i=>`- ${i.title} x${i.qty} — AED ${i.priceAED*i.qty}${i.meta?` ( ${i.meta} )`:''}`).join("\n");
  const text = `Order ${ref}\nSubtotal: AED ${subtotalAED}\n\nCustomer: ${customer.name}\nPhone: ${customer.phone}\nEmail: ${customer.email}\nAddress: ${customer.address}\nNotes: ${customer.notes || ''}\n\nItems:\n${lines}`;
  const html = text.replace(/\n/g, "<br/>");
  await sendOrderEmail({ to: "Pasacoffeetrading@gmail.com", text, html });
  return NextResponse.json({ ok: true, orderNo: ref });
}
