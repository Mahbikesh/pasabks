import Link from "next/link";
import { CartDrawer } from "@/components/cart/cart-drawer";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl p-4 space-y-10">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">PASA Coffee</h1>
        <nav className="flex items-center gap-3">
          <Link href="/training">Training</Link>
          <Link href="/gadgets">Gadgets</Link>
          <Link href="/machines">Machines</Link>
          <Link href="/events">Coffee Bar</Link>
          <Link href="/quiz">Quiz</Link>
          <CartDrawer />
        </nav>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">We don’t just sell beans. We teach why they taste <b>this</b> good.</h2>
          <p className="opacity-80">Training, events, rentals and pro gadgets—crafted for Dubai’s coffee lovers.</p>
          <div className="flex gap-3">
            <a className="btn" href="/training">Start Training</a>
            <a className="btn" href="/gadgets">Shop Gadgets</a>
          </div>
        </div>
        <div className="card p-6">Add your hero image/video here.</div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {([["Training","/training"],["Events","/events"],["Rentals","/machines"],["Gadgets","/gadgets"]] as const).map(([t, href]) => (
          <a key={t} className="card p-6 hover:scale-[1.01] transition" href={href}>
            <div className="text-xl font-semibold">{t}</div>
            <div className="opacity-70">Learn more →</div>
          </a>
        ))}
      </section>

      <section className="card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Play the Coffee Quiz</h3>
            <p className="opacity-80">Answer 10 and win a discount code.</p>
          </div>
          <a className="btn" href="/quiz">Play Now</a>
        </div>
      </section>
    </main>
  );
}
