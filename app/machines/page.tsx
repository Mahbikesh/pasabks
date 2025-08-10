import { prisma } from "@/lib/db";

export default async function Machines() {
  const sale = await prisma.machine.findMany({ where: { type: "sale" } });
  const rental = await prisma.machine.findMany({ where: { type: "rental" } });
  return (
    <main className="mx-auto max-w-6xl p-4 space-y-6">
      <h1 className="text-3xl font-bold">Espresso Machines</h1>
      <h2 className="text-xl font-semibold">For Sale</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sale.map(m => (
          <div key={m.id} className="card p-4">
            <div className="h-48 bg-roast-800 rounded-2xl" />
            <div className="flex items-center justify-between pt-2">
              <div className="font-semibold">{m.title}</div>
              <div>AED {m.priceAED}</div>
            </div>
            <a className="btn w-full mt-2" href="/checkout">Add to Cart (demo)</a>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-semibold pt-6">For Rental</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rental.map(m => (
          <div key={m.id} className="card p-4">
            <div className="h-48 bg-roast-800 rounded-2xl" />
            <div className="flex items-center justify-between pt-2">
              <div className="font-semibold">{m.title}</div>
              <div>AED {m.priceAED} / day</div>
            </div>
            <a className="btn w-full mt-2" href="/checkout">Add to Cart (demo)</a>
          </div>
        ))}
      </div>
    </main>
  );
}
