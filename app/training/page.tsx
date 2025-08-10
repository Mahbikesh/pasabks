import { prisma } from "@/lib/db";

export default async function Training() {
  const courses = await prisma.course.findMany({ orderBy: { priceAED: "asc" } });
  return (
    <main className="mx-auto max-w-6xl p-4 space-y-6">
      <h1 className="text-3xl font-bold">Training</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {courses.map(c => (<CourseCard key={c.id} id={c.id} title={c.title} image={c.image} priceAED={c.priceAED} />))}
      </div>
    </main>
  );
}

function CourseCard({ id, title, image, priceAED }:{ id:string; title:string; image:string; priceAED:number }){
  // dynamic import of client card is omitted for simplicity; inline client button not possible in server component
  return (
    <div className="card p-4 space-y-2">
      <div className="h-48 bg-roast-800 rounded-2xl" />
      <div className="flex items-center justify-between">
        <div className="font-semibold">{title}</div>
        <div>AED {priceAED}</div>
      </div>
      <a className="btn w-full" href="/checkout">Add to Cart (demo)</a>
    </div>
  );
}
