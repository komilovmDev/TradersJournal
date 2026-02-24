import type { Metadata } from "next";
import "./../styles/globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "TradersJournal – Professional savdo jurnali",
  description:
    "TradersJournal – treyderlar uchun premium darajadagi savdo jurnali va analitika platformasi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-gradient-to-br from-[#020617] via-[#020016] to-[#020617]",
          "text-slate-100 antialiased"
        )}
      >
        <div
          className={cn(
            "pointer-events-none fixed inset-0",
            "bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%),",
            "radial-gradient(circle_at_bottom,_rgba(45,212,191,0.16)_0,_transparent_55%)]"
          )}
        />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}

