import Image from "next/image";
import { money } from "@/lib/utils";

export function ProductCard({
  title, image, priceAED, onAdd, children,
}: { title: string; image: string; priceAED: number; onAdd?: () => void; children?: React.ReactNode }) {
  return (
    <div className="card p-4 space-y-3">
      <div className="relative h-48 w-full overflow-hidden rounded-2xl">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="text-roast-200">{money(priceAED)}</span>
      </div>
      {children}
      {onAdd && <button className="btn w-full" onClick={onAdd}>Add to Cart</button>}
    </div>
  );
}
