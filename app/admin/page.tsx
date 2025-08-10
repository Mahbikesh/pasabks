import { auth } from "@/auth";
import Link from "next/link";

export default async function Admin(){
  const session = await auth();
  if(!session) return <div className="p-6">Unauthorized</div>
  return (
    <main className="mx-auto max-w-5xl p-6 space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {["courses","gadgets","machines","events","questions","discounts","orders"].map(slug => (
          <Link key={slug} className="card p-6" href={`/admin/${slug}`}>{slug}</Link>
        ))}
      </div>
    </main>
  );
}
