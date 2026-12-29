import React, { useState, useEffect } from 'react';
import { CloseIcon, ShoppingBagIcon, CheckCircleIcon, ArrowRightIcon } from './icons';
import { formatPrice } from '../utils/currency';

const TIMELINE_STEPS = ['PENDING', 'PAID', 'ACCEPTED', 'SHIPPED', 'DELIVERED'];

function getStatusBadge(status) {
  switch (status) {
    case 'PAID':
    case 'DELIVERED':
    case 'COMPLETED':
      return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900';
    case 'SHIPPED':
    case 'ACCEPTED':
      return 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-900';
    case 'FAILED':
    case 'CANCELLED':
      return 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-900';
    default:
      return 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900';
  }
}

export default function OrdersModal({ isOpen, onClose, user, onRequireAuth }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!isOpen || !user) return;
    let active = true;
    setLoading(true);
    setError('');
    setSelectedOrder(null);

    fetch('/api/orders', { credentials: 'include' })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load orders.');
        return data;
      })
      .then((data) => {
        if (active) setOrders(data.orders || []);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, user]);

  if (!isOpen) return null;

  const parseAddress = (raw) => {
    try {
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch {
      return null;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-modal-title"
    >
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-[#131E32] rounded border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBagIcon size={18} className="text-[#0F3A5D] dark:text-[#38BDF8]" />
            <h2 id="orders-modal-title" className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
              {selectedOrder ? `Order ${selectedOrder.orderNumber}` : 'My Orders'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#E2E8F0] dark:hover:bg-[#1E293B] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white transition-colors"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 flex-1 space-y-4">
          {!user ? (
            <div className="text-center py-10 space-y-3">
              <p className="text-xs text-[#64748B]">Sign in to view your order history and tracking updates.</p>
              <button
                type="button"
                onClick={onRequireAuth}
                className="px-5 py-2.5 rounded bg-[#0F3A5D] hover:bg-[#0A2840] text-white font-semibold text-xs uppercase tracking-wider"
              >
                Sign In
              </button>
            </div>
          ) : loading ? (
            <div className="py-12 text-center text-xs text-[#64748B]">Loading your orders...</div>
          ) : error ? (
            <div className="p-3 rounded bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
              {error}
            </div>
          ) : selectedOrder ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-xs font-semibold text-[#0F3A5D] dark:text-[#38BDF8] hover:underline"
              >
                ← Back to all orders
              </button>

              <div className="p-4 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">Order {selectedOrder.orderNumber}</p>
                  <p className="text-[#64748B]">
                    Placed on {new Date(selectedOrder.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${getStatusBadge(selectedOrder.status)}`}>
                    Payment: {selectedOrder.status}
                  </span>
                  <span className="font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC]">
                    {formatPrice(selectedOrder.totalAmountPaise / 100)}
                  </span>
                </div>
              </div>

              {/* Tracking Timeline */}
              {selectedOrder.subOrders?.map((sub) => {
                const currentIdx = Math.max(0, TIMELINE_STEPS.indexOf(sub.status));
                return (
                  <div key={sub.id} className="p-4 rounded border border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">Shipment {sub.subOrderNumber}</span>
                      <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${getStatusBadge(sub.status)}`}>
                        {sub.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-1.5 pt-1">
                      {TIMELINE_STEPS.map((step, idx) => {
                        const active = sub.status !== 'CANCELLED' && idx <= currentIdx;
                        return (
                          <div key={step} className="space-y-1">
                            <div className={`h-1.5 rounded-full ${active ? 'bg-[#0F3A5D] dark:bg-[#38BDF8]' : 'bg-[#E2E8F0] dark:bg-[#1E293B]'}`} />
                            <p className={`text-[10px] font-semibold truncate ${active ? 'text-[#0F172A] dark:text-[#F8FAFC]' : 'text-[#94A3B8]'}`}>
                              {step}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      {sub.items?.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 text-xs">
                          <div className="w-10 h-14 rounded bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden shrink-0 flex items-center justify-center">
                            {item.coverImage ? (
                              <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover" />
                            ) : (
                              <CheckCircleIcon size={14} className="text-[#94A3B8]" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-display font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">{item.title}</p>
                            <p className="text-[11px] text-[#64748B] truncate">{item.author} · {item.condition.replace('_', ' ')}</p>
                          </div>
                          <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">{formatPrice(item.pricePaise / 100)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              {(() => {
                const addr = parseAddress(selectedOrder.shippingAddress);
                if (!addr) return null;
                return (
                  <div className="p-3.5 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] text-xs space-y-1">
                    <p className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">Delivery Address</p>
                    <p className="text-[#64748B]">
                      {addr.fullName} · {addr.streetAddress}, {addr.city}, {addr.state} - {addr.pinCode} · {addr.phone}
                    </p>
                  </div>
                );
              })()}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="font-display font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC]">No orders yet</p>
              <p className="text-xs text-[#64748B]">When you purchase a book, your order and tracking timeline will appear here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => {
                const allItems = order.subOrders?.flatMap((s) => s.items || []) || [];
                const deliveryStatus = order.subOrders?.[0]?.status || order.status;
                return (
                  <div
                    key={order.id}
                    className="p-4 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">{order.orderNumber}</span>
                        <span className="text-[#64748B] ml-2">
                          {new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                        <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${getStatusBadge(deliveryStatus)}`}>
                          Delivery: {deliveryStatus}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 overflow-hidden">
                        {allItems.slice(0, 3).map((item) => (
                          <div key={item.id} className="w-10 h-14 rounded bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden shrink-0">
                            {item.coverImage ? (
                              <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover" />
                            ) : null}
                          </div>
                        ))}
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                            {allItems[0]?.title || 'Book Order'}
                            {allItems.length > 1 ? ` + ${allItems.length - 1} more` : ''}
                          </p>
                          <p className="text-xs font-bold text-[#0F3A5D] dark:text-[#38BDF8]">
                            {formatPrice(order.totalAmountPaise / 100)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="px-3 py-1.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-1 shrink-0"
                      >
                        <span>Details</span>
                        <ArrowRightIcon size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
