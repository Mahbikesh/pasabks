import "./globals.css";
import type { Metadata } from "next";
import { CoffeeBackgroundToggle } from "@/components/coffee/background-toggle";

export const metadata: Metadata = {
  title: "PASA Coffee — Training, Gadgets, Rentals & Events",
  description: "Specialty coffee training, gadgets, espresso machines, and event bars.",
  openGraph: { title: "PASA Coffee", description: "Specialty coffee in Dubai", images: ["/og.png"] },
  twitter: { card: "summary_large_image", images: ["/og.png"], title: "PASA Coffee" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased bg-roast-900 text-roast-100">
        <CoffeeBackgroundToggle />
        {children}
      </body>
    </html>
  );
}
