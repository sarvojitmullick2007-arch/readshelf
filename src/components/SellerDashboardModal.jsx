import React, { useState, useEffect, useCallback } from 'react';
import {
  CloseIcon,
  BookOpenIcon,
  ShoppingBagIcon,
  TrashIcon,
  CheckCircleIcon,
} from './icons';
import { formatPrice } from '../utils/currency';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'listings', label: 'My Listings' },
  { id: 'orders', label: 'Seller Orders' },
];

function statusBadge(status) {
  switch (status) {
    case 'ACTIVE':
    case 'PAID':
    case 'DELIVERED':
    case 'COMPLETED':
      return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900';
    case 'ACCEPTED':
    case 'SHIPPED':
      return 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-900';
    case 'PAUSED':
    case 'PENDING':
      return 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900';
    default:
      return 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-900';
  }
}

export default function SellerDashboardModal({
  isOpen,
  onClose,
  user,
  onRequireAuth,
  onOpenSellModal,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState({ seller: null, stats: null, listings: [], orders: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingListing, setEditingListing] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [confirmAction, setConfirmAction] = useState(null);
  const [shippingOrder, setShippingOrder] = useState(null);
  const [courierName, setCourierName] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');

  const loadDashboard = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/seller/dashboard', { credentials: 'include' });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to load seller dashboard.');
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (isOpen && user) {
      loadDashboard();
    }
  }, [isOpen, user, loadDashboard]);

  if (!isOpen) return null;

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingListing) return;
    setError('');
    try {
      const res = await fetch(`/api/seller/listings/${editingListing.id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
        body: JSON.stringify({
          priceRupees: Number(editPrice),
          conditionNotes: editNotes,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not update listing.');
      setEditingListing(null);
      loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleTogglePause = async (listing) => {
    const nextStatus = listing.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    try {
      const res = await fetch(`/api/seller/listings/${listing.id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not update status.');
      loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleConfirmDestructive = async () => {
    if (!confirmAction) return;
    setError('');
    try {
      if (confirmAction.type === 'remove-listing') {
        const res = await fetch(`/api/seller/listings/${confirmAction.id}`, {
          method: 'DELETE',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Could not remove listing.');
      } else if (confirmAction.type === 'cancel-order') {
        const res = await fetch(`/api/seller/orders/${confirmAction.id}/status`, {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
          body: JSON.stringify({ status: 'CANCELLED' }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Could not cancel order.');
      }
      setConfirmAction(null);
      loadDashboard();
    } catch (err) {
      setError(err.message);
      setConfirmAction(null);
    }
  };

  const handleOrderStatus = async (subOrderId, status, tracking = {}) => {
    setError('');
    try {
      const res = await fetch(`/api/seller/orders/${subOrderId}/status`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'X-ReadShelf': '1' },
        body: JSON.stringify({ status, ...tracking }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not update order status.');
      setShippingOrder(null);
      setCourierName('');
      setTrackingNumber('');
      loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  };

  const stats = data.stats || {
    activeListings: 0,
    soldBooks: 0,
    pendingFulfillment: 0,
    completedOrders: 0,
    earningsPaise: 0,
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="seller-dashboard-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-[#131E32] rounded border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] shrink-0">
          <div className="flex items-center gap-2">
            <BookOpenIcon size={18} className="text-[#0F3A5D] dark:text-[#38BDF8]" />
            <h2 id="seller-dashboard-title" className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
              Seller Dashboard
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

        {/* Navigation Tabs */}
        {user && (
          <div className="flex items-center justify-between px-5 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32] shrink-0 overflow-x-auto">
            <div className="flex gap-4">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 text-xs font-semibold border-b-2 transition-colors motion-reduce:transition-none whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#0F3A5D] dark:border-[#38BDF8] text-[#0F3A5D] dark:text-[#38BDF8]'
                      : 'border-transparent text-[#64748B] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSellModal?.();
              }}
              className="px-3 py-1.5 rounded bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-[11px] uppercase tracking-wider shrink-0 transition-colors"
            >
              + List Another Book
            </button>
          </div>
        )}

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 flex-1 space-y-4">
          {!user ? (
            <div className="text-center py-10 space-y-3">
              <p className="text-xs text-[#64748B]">Sign in to manage your listings and seller orders.</p>
              <button
                type="button"
                onClick={onRequireAuth}
                className="px-5 py-2.5 rounded bg-[#0F3A5D] hover:bg-[#0A2840] text-white font-semibold text-xs uppercase tracking-wider"
              >
                Sign In
              </button>
            </div>
          ) : loading ? (
            <div className="py-12 text-center text-xs text-[#64748B]">Loading seller dashboard...</div>
          ) : (
            <>
              {error && (
                <div className="p-3 rounded bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                  {error}
                </div>
              )}

              {/* Confirmation Dialog */}
              {confirmAction && (
                <div className="p-4 rounded bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-amber-900 dark:text-amber-200">{confirmAction.message}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmAction(null)}
                      className="px-3 py-1.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32] font-semibold"
                    >
                      Keep
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmDestructive}
                      className="px-3 py-1.5 rounded bg-red-700 hover:bg-red-800 text-white font-semibold"
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              )}

              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {[
                    { label: 'Active Listings', value: stats.activeListings },
                    { label: 'Sold Books', value: stats.soldBooks },
                    { label: 'Pending Fulfilment', value: stats.pendingFulfillment },
                    { label: 'Completed Orders', value: stats.completedOrders },
                    { label: 'Verified Earnings', value: formatPrice(stats.earningsPaise / 100) },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="p-4 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] transition-transform duration-200 motion-reduce:transition-none"
                    >
                      <p className="text-[11px] font-semibold text-[#64748B]">{m.label}</p>
                      <p className="text-xl font-bold font-display text-[#0F172A] dark:text-[#F8FAFC] mt-1">{m.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* MY LISTINGS TAB */}
              {activeTab === 'listings' && (
                <div className="space-y-3">
                  {editingListing && (
                    <form
                      onSubmit={handleSaveEdit}
                      className="p-4 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#0F3A5D] dark:border-[#38BDF8] space-y-3 text-xs"
                    >
                      <p className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Edit "{editingListing.book?.title}"
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#64748B] mb-1">Price (₹)</label>
                          <input
                            type="number"
                            min="10"
                            max="50000"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            className="w-full px-3 py-2 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32]"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-[#64748B] mb-1">Condition Notes</label>
                          <input
                            type="text"
                            maxLength={500}
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            className="w-full px-3 py-2 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32]"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingListing(null)}
                          className="px-3 py-1.5 rounded border border-[#E2E8F0] dark:border-[#1E293B]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded bg-[#0F3A5D] text-white font-semibold"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  )}

                  {data.listings.length === 0 ? (
                    <div className="text-center py-10 space-y-2">
                      <p className="font-display font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC]">No listings yet</p>
                      <p className="text-xs text-[#64748B]">List a book from your shelf to start selling.</p>
                    </div>
                  ) : (
                    data.listings.map((listing) => (
                      <div
                        key={listing.id}
                        className="p-3.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] hover:border-[#0F3A5D]/40 dark:hover:border-[#38BDF8]/40 transition-colors flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-14 rounded bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden shrink-0 flex items-center justify-center">
                            {listing.book?.coverImage ? (
                              <img src={listing.book.coverImage} alt={listing.book.title} className="w-full h-full object-cover" />
                            ) : (
                              <BookOpenIcon size={16} className="text-[#94A3B8]" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-display font-bold text-xs text-[#0F172A] dark:text-[#F8FAFC] truncate">
                              {listing.book?.title || 'Untitled Book'}
                            </p>
                            <p className="text-[11px] text-[#64748B]">
                              {formatPrice(listing.pricePaise / 100)} · {listing.condition.replace('_', ' ')}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${statusBadge(listing.status)}`}>
                            {listing.status}
                          </span>
                          {['ACTIVE', 'PAUSED'].includes(listing.status) && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingListing(listing);
                                  setEditPrice(String(listing.pricePaise / 100));
                                  setEditNotes(listing.conditionNotes || '');
                                }}
                                className="px-2.5 py-1 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32] text-[11px] font-semibold"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleTogglePause(listing)}
                                className="px-2.5 py-1 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32] text-[11px] font-semibold"
                              >
                                {listing.status === 'ACTIVE' ? 'Pause' : 'Resume'}
                              </button>
                              {(!listing._count?.orderItems || listing._count.orderItems === 0) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmAction({
                                      type: 'remove-listing',
                                      id: listing.id,
                                      message: `Remove "${listing.book?.title}" from your listings?`,
                                    })
                                  }
                                  className="p-1.5 text-[#94A3B8] hover:text-red-700"
                                  title="Remove listing"
                                >
                                  <TrashIcon size={14} />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* SELLER ORDERS TAB */}
              {activeTab === 'orders' && (
                <div className="space-y-3">
                  {data.orders.length === 0 ? (
                    <div className="text-center py-10 space-y-2">
                      <ShoppingBagIcon size={22} className="mx-auto text-[#94A3B8]" />
                      <p className="font-display font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC]">No seller orders yet</p>
                      <p className="text-xs text-[#64748B]">Orders for your listed books will appear here.</p>
                    </div>
                  ) : (
                    data.orders.map((sub) => {
                      const isPaid = sub.order?.status === 'PAID';
                      const isSandbox = sub.order?.razorpayOrderId?.startsWith('dev_ord_');
                      let addr = null;
                      try {
                        addr = sub.order?.shippingAddress ? JSON.parse(sub.order.shippingAddress) : null;
                      } catch {
                        addr = null;
                      }

                      return (
                        <div
                          key={sub.id}
                          className="p-4 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] space-y-3 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">{sub.subOrderNumber}</span>
                              {isSandbox && (
                                <span className="ml-2 px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900 text-[10px] font-semibold">
                                  Sandbox Order
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${statusBadge(sub.order?.status)}`}>
                                Payment: {sub.order?.status}
                              </span>
                              <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${statusBadge(sub.status)}`}>
                                {sub.status}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            {sub.items?.map((item) => (
                              <div key={item.id} className="flex items-center justify-between">
                                <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{item.title}</span>
                                <span className="font-bold">{formatPrice(item.pricePaise / 100)}</span>
                              </div>
                            ))}
                          </div>

                          {isPaid && addr && (
                            <p className="text-[11px] text-[#64748B]">
                              Ship to: {addr.fullName}, {addr.city}, {addr.state} - {addr.pinCode}
                            </p>
                          )}

                          {shippingOrder === sub.id && (
                            <div className="p-3 rounded bg-white dark:bg-[#131E32] border border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input
                                  placeholder="Courier name (optional)"
                                  value={courierName}
                                  onChange={(e) => setCourierName(e.target.value)}
                                  className="px-2.5 py-1.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]"
                                />
                                <input
                                  placeholder="Tracking number (optional)"
                                  value={trackingNumber}
                                  onChange={(e) => setTrackingNumber(e.target.value)}
                                  className="px-2.5 py-1.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]"
                                />
                              </div>
                              <div className="flex gap-2 justify-end">
                                <button
                                  type="button"
                                  onClick={() => setShippingOrder(null)}
                                  className="px-3 py-1 rounded border border-[#E2E8F0] dark:border-[#1E293B]"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleOrderStatus(sub.id, 'SHIPPED', {
                                      ...(courierName ? { courierName } : {}),
                                      ...(trackingNumber ? { trackingNumber } : {}),
                                    })
                                  }
                                  className="px-3 py-1 rounded bg-[#0F3A5D] text-white font-semibold"
                                >
                                  Confirm Shipment
                                </button>
                              </div>
                            </div>
                          )}

                          {isPaid && (
                            <div className="flex flex-wrap gap-2 pt-1">
                              {sub.status === 'PAID' && (
                                <button
                                  type="button"
                                  onClick={() => handleOrderStatus(sub.id, 'ACCEPTED')}
                                  className="px-3 py-1.5 rounded bg-[#0F3A5D] text-white font-semibold text-[11px]"
                                >
                                  Accept Order
                                </button>
                              )}
                              {sub.status === 'ACCEPTED' && (
                                <button
                                  type="button"
                                  onClick={() => setShippingOrder(sub.id)}
                                  className="px-3 py-1.5 rounded bg-[#0F3A5D] text-white font-semibold text-[11px]"
                                >
                                  Mark Shipped
                                </button>
                              )}
                              {sub.status === 'SHIPPED' && (
                                <button
                                  type="button"
                                  onClick={() => handleOrderStatus(sub.id, 'DELIVERED')}
                                  className="px-3 py-1.5 rounded bg-emerald-700 text-white font-semibold text-[11px] flex items-center gap-1"
                                >
                                  <CheckCircleIcon size={12} />
                                  <span>Mark Delivered</span>
                                </button>
                              )}
                              {['PAID', 'ACCEPTED'].includes(sub.status) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmAction({
                                      type: 'cancel-order',
                                      id: sub.id,
                                      message: `Cancel order ${sub.subOrderNumber}?`,
                                    })
                                  }
                                  className="px-3 py-1.5 rounded border border-red-300 dark:border-red-900 text-red-700 dark:text-red-300 font-semibold text-[11px]"
                                >
                                  Cancel Order
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
