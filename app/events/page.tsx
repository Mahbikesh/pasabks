import { prisma } from "@/lib/db";
export default async function Events() {
  const packs = await prisma.eventPackage.findMany();
  return (
    <main className="mx-auto max-w-6xl p-4 space-y-6">
      <h1 className="text-3xl font-bold">Coffee Bar Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {packs.map(p => (
          <div key={p.id} className="card p-4">
            <div className="h-48 bg-roast-800 rounded-2xl" />
            <div className="flex items-center justify-between pt-2">
              <div className="font-semibold">{p.title}</div>
              <div>AED {p.dailyRateAED}/day</div>
            </div>
            <a className="btn w-full mt-2" href="/checkout">Add to Cart (demo)</a>
          </div>
        ))}
      </div>
    </main>
  );
}
