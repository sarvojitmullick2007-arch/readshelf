import React from "react";
import Link from "next/link";
import { PlusCircle, PackageCheck, Coins, ArrowRight, Check } from "lucide-react";

export default function HowSellingWorksSection() {
  const steps = [
    {
      num: "01",
      icon: <PlusCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />,
      title: "1. List in 60 Seconds",
      description: "Type an ISBN to autofill book details. Pick your condition (New to Acceptable), upload 2+ real photos, and set your asking price in ₹.",
      perks: ["0% listing fees", "Automatic ISBN catalog data", "Set flat or free shipping"],
    },
    {
      num: "02",
      icon: <PackageCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />,
      title: "2. Pack & Dispatch",
      description: "When a reader purchases your book, pack it securely and hand it over to your chosen courier (India Post, Delhivery, DTDC, etc.) with a tracking number.",
      perks: ["Automated tracking updates", "In-app buyer messaging", "Courier pickup from your address"],
    },
    {
      num: "03",
      icon: <Coins className="w-6 h-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />,
      title: "3. Direct Bank Payout",
      description: "Once the book is delivered, funds held in escrow are released straight into your bank account after the 7-day dispute window.",
      perks: ["Automated bank deposits", "Transparent commission breakdown", "Protected against fraudulent claims"],
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[var(--surface)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            SIMPLE SELLING PROCESS
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--text-dark)]">
            Sell your books in 3 easy steps
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Turn books sitting on your shelf into earnings while helping fellow readers discover great stories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-3xl bg-[var(--surface-muted)] border border-[var(--border)] flex flex-col justify-between"
            >
              <div>
                <span className="text-5xl font-black text-amber-500/15 dark:text-amber-400/10 absolute top-4 right-5 select-none font-display">
                  {step.num}
                </span>

                <div className="w-12 h-12 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center mb-6 shadow-xs">
                  {step.icon}
                </div>

                <h3 className="font-display font-bold text-xl text-[var(--text-dark)] mb-3">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
                {step.perks.map((p, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition-all active:scale-95"
          >
            <span>Start Selling Your Books Today</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  );
}
