"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CanonicalBook, CartItemModel, MultiSellerCart, SellerListing } from "@/types";

interface CartContextType {
  cart: MultiSellerCart;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (listing: SellerListing, book: CanonicalBook, quantity?: number) => void;
  removeFromCart: (listingId: string) => void;
  updateQuantity: (listingId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const defaultCart: MultiSellerCart = {
  items: [],
  groupedBySeller: [],
  subtotalPaise: 0,
  shippingTotalPaise: 0,
  discountPaise: 0,
  totalPaise: 0,
  totalSavingsPaise: 0,
};

const CartContext = createContext<CartContextType | undefined>(undefined);

function calculateMultiSellerCart(items: CartItemModel[]): MultiSellerCart {
  // Group items by seller
  const sellerMap = new Map<string, {
    seller: CartItemModel["listing"]["seller"];
    items: CartItemModel[];
    subtotalPaise: number;
    shippingFeePaise: number;
  }>();

  let overallSubtotal = 0;
  let overallShipping = 0;
  let overallSavings = 0;

  for (const item of items) {
    const sId = item.listing.sellerId;
    const itemTotal = item.listing.pricePaise * item.quantity;
    overallSubtotal += itemTotal;

    if (item.listing.mrpPaise && item.listing.mrpPaise > item.listing.pricePaise) {
      overallSavings += (item.listing.mrpPaise - item.listing.pricePaise) * item.quantity;
    }

    if (!sellerMap.has(sId)) {
      sellerMap.set(sId, {
        seller: item.listing.seller,
        items: [item],
        subtotalPaise: itemTotal,
        shippingFeePaise: item.listing.shippingFeePaise, // each seller packages once
      });
      overallShipping += item.listing.shippingFeePaise;
    } else {
      const entry = sellerMap.get(sId)!;
      entry.items.push(item);
      entry.subtotalPaise += itemTotal;
      // Note: If multiple books are from the SAME seller, shipping fee is pooled / flat ₹49 for that shipment!
    }
  }

  const groupedBySeller = Array.from(sellerMap.entries()).map(([sellerId, data]) => ({
    sellerId,
    seller: data.seller,
    items: data.items,
    subtotalPaise: data.subtotalPaise,
    shippingFeePaise: data.shippingFeePaise,
    sellerTotalPaise: data.subtotalPaise + data.shippingFeePaise,
  }));

  const totalPaise = overallSubtotal + overallShipping;

  return {
    items,
    groupedBySeller,
    subtotalPaise: overallSubtotal,
    shippingTotalPaise: overallShipping,
    discountPaise: 0,
    totalPaise,
    totalSavingsPaise: overallSavings,
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItemModel[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("readshelf-cart-items");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignored
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage and notify listeners on change
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("readshelf-cart-items", JSON.stringify(items));
      window.dispatchEvent(new Event("readshelf-cart-updated"));
    } catch {
      // Ignored
    }
  }, [items, isLoaded]);

  const addToCart = (listing: SellerListing, book: CanonicalBook, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.listingId === listing.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const nextQty = Math.min(listing.quantity, updated[existingIndex].quantity + quantity);
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: nextQty,
        };
        return updated;
      }
      return [...prev, { listingId: listing.id, quantity, listing, book }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (listingId: string) => {
    setItems((prev) => prev.filter((i) => i.listingId !== listingId));
  };

  const updateQuantity = (listingId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(listingId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => {
        if (i.listingId === listingId) {
          const clamped = Math.min(i.listing.quantity, quantity);
          return { ...i, quantity: clamped };
        }
        return i;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cart = calculateMultiSellerCart(items);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
