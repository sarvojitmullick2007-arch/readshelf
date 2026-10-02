"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  User, 
  Package, 
  ShoppingBag, 
  Store, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  MapPin, 
  ExternalLink,
  PlusCircle,
  AlertCircle,
  Truck
} from "lucide-react";
import { formatINR } from "@/lib/formatters";
import { DEMO_BOOKS } from "@/data/seedData";

export default function AccountDashboardPage() {
  const [activeTab, setActiveTab] = useState<"orders" | "listings" | "profile">("orders");

  // Mock buyer orders
  const mockOrders = [
    {
      id: "RS-89421",
      date: "28 Sep 2026",
      status: "SHIPPED",
      subOrders: [
        {
          seller: "Kavita Rao (Bookworm's Corner)",
          location: "Bengaluru, Karnataka",
          bookTitle: "Atomic Habits",
          author: "James Clear",
          condition: "Like New",
          pricePaise: 29900,
          shippingPaise: 4900,
          status: "In Transit via India Post Speed Post",
          trackingNumber: "EK928374615IN",
          deliveryEstimate: "Expected by 04 Oct 2026",
          escrowStatus: "Funds Held in Escrow (₹348)",
        },
      ],
      totalAmountPaise: 34800,
    },
    {
      id: "RS-87210",
      date: "12 Sep 2026",
      status: "DELIVERED",
      subOrders: [
        {
          seller: "College Street Antiquarian",
          location: "Kolkata, West Bengal",
          bookTitle: "Thinking, Fast and Slow",
          author: "Daniel Kahneman",
          condition: "Very Good",
          pricePaise: 32000,
          shippingPaise: 4900,
          status: "Delivered & Verified",
          trackingNumber: "DEL649201948",
          deliveryEstimate: "Delivered on 16 Sep 2026",
          escrowStatus: "Payout Released to Seller",
        },
      ],
      totalAmountPaise: 36900,
    },
  ];

  // Mock seller listings
  const mockListings = [
    {
      id: "lst-101",
      title: "The Alchemist",
      author: "Paulo Coelho",
      condition: "Like New",
      pricePaise: 19900,
      mrpPaise: 35000,
      status: "ACTIVE",
      views: 48,
      orders: 2,
    },
    {
      id: "lst-102",
      title: "Project Hail Mary",
      author: "Andy Weir",
      condition: "Very Good",
      pricePaise: 35000,
      mrpPaise: 69900,
      status: "ACTIVE",
      views: 76,
      orders: 1,
    },
  ];

  return (
    <div className="py-10 sm:py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Profile Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
            P
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold font-display text-[var(--text-dark)]">
                Priya Sharma
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                Verified Reader
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              priya.sharma@example.com • Member since 2026
            </p>
          </div>
        </div>

        <Link
          href="/sell"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>List a Book</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border)] pb-1">
        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === "orders"
              ? "bg-amber-600 text-white shadow-xs"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
          }`}
        >
          My Orders ({mockOrders.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("listings")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === "listings"
              ? "bg-amber-600 text-white shadow-xs"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
          }`}
        >
          My Selling Shelf ({mockListings.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === "profile"
              ? "bg-amber-600 text-white shadow-xs"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
          }`}
        >
          Saved Address & Security
        </button>
      </div>

      {/* Tab 1: Orders */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
              Purchased Books & Shipments
            </h2>
            <span className="text-xs text-[var(--text-muted)]">
              Protected by 7-day Escrow Return Policy
            </span>
          </div>

          {mockOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] overflow-hidden shadow-xs space-y-4 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3 text-xs">
                <div>
                  <span className="font-bold text-[var(--text-dark)] text-sm">Order #{order.id}</span>
                  <span className="text-[var(--text-muted)] ml-2">Placed on {order.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-lg font-bold text-[11px] ${
                    order.status === "SHIPPED" 
                      ? "bg-sky-500/10 text-sky-700 dark:text-sky-400" 
                      : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                  }`}>
                    {order.status}
                  </span>
                  <span className="font-extrabold text-sm text-[var(--text-dark)]">
                    {formatINR(order.totalAmountPaise)}
                  </span>
                </div>
              </div>

              {order.subOrders.map((sub, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">
                      Shipped by: <strong className="text-[var(--text-dark)]">{sub.seller}</strong> ({sub.location})
                    </span>
                    <span className="font-mono text-[var(--text-secondary)]">{sub.trackingNumber}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[var(--surface-muted)] flex items-center justify-between text-xs">
                    <div>
                      <h4 className="font-bold text-sm text-[var(--text-dark)]">{sub.bookTitle}</h4>
                      <p className="text-[var(--text-muted)]">By {sub.author} • Condition: {sub.condition}</p>
                    </div>
                    <span className="font-bold text-sm text-[var(--text-dark)]">
                      {formatINR(sub.pricePaise)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      {sub.status} • {sub.deliveryEstimate}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[var(--text-muted)]">{sub.escrowStatus}</span>
                      {order.status === "DELIVERED" && (
                        <button
                          type="button"
                          className="text-amber-600 font-bold hover:underline"
                        >
                          Leave Review
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Seller Shelf */}
      {activeTab === "listings" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
                Active Listings on ReadShelf
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Your listings are visible to buyers across India with zero upfront fees
              </p>
            </div>
            <Link
              href="/sell"
              className="px-4 py-2 rounded-xl bg-amber-600 text-white font-bold text-xs"
            >
              + Add New Book
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockListings.map((lst) => (
              <div
                key={lst.id}
                className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] space-y-3 shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-base text-[var(--text-dark)]">{lst.title}</h3>
                    <p className="text-xs text-[var(--text-muted)]">By {lst.author}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    {lst.status}
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold font-display text-[var(--text-dark)]">
                    {formatINR(lst.pricePaise)}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] line-through">
                    {formatINR(lst.mrpPaise)}
                  </span>
                </div>

                <div className="pt-2 border-t border-[var(--border)] flex justify-between text-xs text-[var(--text-muted)]">
                  <span>Condition: <strong>{lst.condition}</strong></span>
                  <span>{lst.views} views • {lst.orders} sales</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Saved Address */}
      {activeTab === "profile" && (
        <div className="p-6 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] space-y-4">
          <h2 className="text-lg font-bold font-display text-[var(--text-dark)]">
            Saved Delivery Address
          </h2>
          <div className="p-4 rounded-xl bg-[var(--surface-muted)] text-xs space-y-1 border border-[var(--border)] max-w-md">
            <p className="font-bold text-sm text-[var(--text-dark)]">Priya Sharma</p>
            <p className="text-[var(--text-secondary)]">Flat 402, Green Glen Layout, Bellandur</p>
            <p className="text-[var(--text-secondary)]">Bengaluru, Karnataka - 560103</p>
            <p className="text-[var(--text-secondary)]">Phone: +91 98765 43210</p>
          </div>
        </div>
      )}

    </div>
  );
}
