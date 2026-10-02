import React from "react";
import { ShieldCheck, PlusCircle, Truck, RefreshCw } from "lucide-react";

export default function TrustFeaturesStrip() {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />,
      title: "Protected Escrow",
      description: "ReadShelf holds buyer funds in escrow until the book arrives and matches the condition report.",
    },
    {
      icon: <PlusCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />,
      title: "Sell in Minutes",
      description: "0% listing fees. Scan or type an ISBN to fetch book data and publish an offer in 60 seconds.",
    },
    {
      icon: <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />,
      title: "Pan-India Shipping",
      description: "Flat-rate courier shipping from verified sellers with online tracking and safe packaging.",
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />,
      title: "Sustainable Reading",
      description: "Keep books in active circulation, reduce paper waste, and save up to 70% compared to new bookstore prices.",
    },
  ];

  return (
    <section className="py-10 bg-[var(--surface)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <div 
              key={idx}
              className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--surface-muted)] border border-[var(--border)]"
            >
              <div className="p-2.5 rounded-xl bg-[var(--surface)] shadow-xs shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-[var(--text-dark)]">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
