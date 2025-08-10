import { prisma } from "@/lib/db";
export async function GET(){
  const all = await prisma.quizQuestion.findMany();
  // Basic random 10
  const qs = [...all].sort(()=>Math.random()-0.5).slice(0,10);
  return Response.json({ qs });
}
