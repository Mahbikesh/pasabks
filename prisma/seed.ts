import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL!;
  const pass = process.env.ADMIN_PASSWORD!;
  const hash = await bcrypt.hash(pass, 10);
  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: { email, passwordHash: hash },
  });

  await prisma.course.createMany({
    data: [
      { slug: "3-day-brewing", title: "3‑Day Brewing Mastery", days: 3, priceAED: 850, summary: "Grind, ratio, extraction—dial in your daily brew.", syllabus: "## Day 1\nExtraction basics...", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", image: "/images/courses/brewing.jpg" },
      { slug: "3-day-latte-art", title: "3‑Day Latte Art", days: 3, priceAED: 950, summary: "Texturing milk, pouring, and patterns.", syllabus: "## Day 1\nMilk science...", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", image: "/images/courses/latte.jpg" },
      { slug: "12-day-all-in-one", title: "12‑Day All‑in‑One Barista", days: 12, priceAED: 3500, summary: "Bean to cup—professional track.", syllabus: "## Overview\nHistory, sensory, espresso, brew bar...", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", image: "/images/courses/allinone.jpg" }
    ],
    skipDuplicates: true,
  });

  const gadgets = Array.from({ length: 12 }).map((_, i) => ({
    slug: `gadget-${i + 1}`,
    title: `Coffee Gadget ${i + 1}`,
    category: ["grinder","kettle","scale","dripper"][i % 4],
    priceAED: 100 + i * 20,
    specs: JSON.stringify({ capacity: f"{250 + i * 10}ml", material: "Steel" }),
    image: `/images/gadgets/${i + 1}.jpg`,
    inStock: true,
  }));
  for (const g of gadgets) { await prisma.gadget.upsert({ where: { slug: g.slug }, create: g, update: g }); }

  for (let i=0;i<6;i++){
    await prisma.machine.upsert({
      where: { slug: `espresso-sale-${i+1}` },
      create: { slug: `espresso-sale-${i+1}`, title: `Espresso Machine S${i+1}`, type: "sale", priceAED: 2500 + i*400, specs: "Dual boiler, PID, 58mm PF", image: `/images/machines/sale-${i+1}.jpg` },
      update: {}
    });
  }
  for (let i=0;i<4;i++){
    await prisma.machine.upsert({
      where: { slug: `espresso-rent-${i+1}` },
      create: { slug: `espresso-rent-${i+1}`, title: `Espresso Machine R${i+1}`, type: "rental", priceAED: 400 + i*100, depositAED: 800, specs: "Single boiler, 58mm PF", image: `/images/machines/rent-${i+1}.jpg` },
      update: {}
    });
  }

  await prisma.eventPackage.createMany({
    data: [
      { slug: "bronze", title: "Bronze", dailyRateAED: 1200, includes: "1 barista, 80 servings/day", image: "/images/events/bronze.jpg" },
      { slug: "gold", title: "Gold", dailyRateAED: 2000, includes: "2 baristas, 150 servings/day", image: "/images/events/gold.jpg" },
      { slug: "platinum", title: "Platinum", dailyRateAED: 3200, includes: "2 baristas + grinder, 250 servings/day", image: "/images/events/platinum.jpg" }
    ],
    skipDuplicates: true
  });

  for (let i=0;i<60;i++){
    await prisma.quizQuestion.create({
      data: { question: `Quiz Q${i+1}: What affects extraction most?`, options: ["Grind size","Cup color","Spoon type","Sticker"], correctIdx: 0, difficulty: i<20?1:(i<40?2:3) }
    });
  }
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
