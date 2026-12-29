import React, { useState, useEffect, useMemo } from 'react';
import BookCover from './BookCover';
import {
  CloseIcon,
  CheckCircleIcon,
  CreditCardIcon,
  MapPinIcon,
  ArrowRightIcon,
  LockIcon,
} from './icons';
import { formatPrice, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../utils/currency';

const STEPS = [
  { id: 'address', label: 'Delivery Address' },
  { id: 'review', label: 'Review Order' },
  { id: 'payment', label: 'Payment' },
  { id: 'confirmation', label: 'Confirmation' },
];

const EMPTY_ADDRESS = {
  fullName: '',
  phone: '',
  streetAddress: '',
  landmark: '',
  city: '',
  state: '',
  pinCode: '',
};

function validateAddress(addr) {
  const errors = {};
  if (!addr.fullName || addr.fullName.trim().length < 2) errors.fullName = 'Full name is required';
  if (!/^[6-9]\d{9}$/.test(addr.phone?.trim() || '')) errors.phone = 'Enter a valid 10-digit Indian mobile number';
  if (!addr.streetAddress || addr.streetAddress.trim().length < 5) errors.streetAddress = 'Street address is required';
  if (!addr.city || addr.city.trim().length < 2) errors.city = 'City is required';
  if (!addr.state || addr.state.trim().length < 2) errors.state = 'State is required';
  if (!/^\d{6}$/.test(addr.pinCode?.trim() || '')) errors.pinCode = 'Enter a valid 6-digit PIN code';
  return errors;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  checkoutData,
  user,
  onRequireAuth,
  onOrderCompleted,
  onViewOrders,
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('new');
  const [address, setAddress] = useState(EMPTY_ADDRESS);
  const [saveAddress, setSaveAddress] = useState(true);
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [pendingOrderId, setPendingOrderId] = useState(null);

  const idempotencyKey = useMemo(
    () => (isOpen ? `chk_${Date.now()}_${Math.random().toString(36).slice(2, 10)}` : ''),
    [isOpen]
  );

  useEffect(() => {
    if (!isOpen) return;
    setStepIndex(0);
    setApiError('');
    setErrors({});
    setConfirmedOrder(null);
    setPendingOrderId(null);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !user) return;
    let active = true;
    fetch('/api/addresses', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : { addresses: [] }))
      .then((data) => {
        if (!active) return;
        const list = data.addresses || [];
        setSavedAddresses(list);
        if (list.length > 0) {
          const def = list.find((a) => a.isDefault) || list[0];
          setSelectedAddressId(def.id);
          setAddress({
            fullName: def.fullName,
            phone: def.phone,
            streetAddress: def.streetAddress,
            landmark: def.landmark || '',
            city: def.city,
            state: def.state,
            pinCode: def.pinCode,
          });
        } else {
          setSelectedAddressId('new');
          setAddress((prev) => ({
            ...prev,
            fullName: prev.fullName || user.name || '',
          }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen, user]);

  if (!isOpen || !checkoutData) return null;

  const items = checkoutData.cartItems || [];
  const subtotal = items.reduce((acc, item) => acc + (item.retailPrice || item.price || 0), 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const finalTotal = subtotal + shippingFee;

  const handleSelectSavedAddress = (addrId) => {
    setSelectedAddressId(addrId);
    setErrors({});
    if (addrId === 'new') {
      setAddress({ ...EMPTY_ADDRESS, fullName: user?.name || '' });
      return;
    }
    const found = savedAddresses.find((a) => a.id === addrId);
    if (found) {
      setAddress({
        fullName: found.fullName,
        phone: found.phone,
        streetAddress: found.streetAddress,
        landmark: found.landmark || '',
        city: found.city,
        state: found.state,
        pinCode: found.pinCode,
      });
    }
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleContinueToReview = (e) => {
    e.preventDefault();
    const validation = validateAddress(address);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setApiError('');
    setStepIndex(1);
  };

  const handlePaymentAction = async (action) => {
    setLoading(true);
    setApiError('');
    try {
      let orderId = pendingOrderId;
      if (!orderId) {
        const checkoutRes = await fetch('/api/orders/checkout', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'X-ReadShelf': '1',
          },
          body: JSON.stringify({
            items: items.map((item) => ({
              listingId: item.listingId || item.id,
              quantity: 1,
            })),
            address,
            saveAddress: selectedAddressId === 'new' && saveAddress,
            idempotencyKey,
          }),
        });
        const checkoutJson = await checkoutRes.json();
        if (!checkoutRes.ok) {
          throw new Error(checkoutJson.error || 'Unable to create order.');
        }
        orderId = checkoutJson.order.id;
        setPendingOrderId(orderId);
      }

      const payRes = await fetch(`/api/orders/${orderId}/pay`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-ReadShelf': '1',
        },
        body: JSON.stringify({ action, paymentMethod }),
      });
      const payJson = await payRes.json();
      if (!payRes.ok) {
        throw new Error(payJson.error || 'Payment verification failed.');
      }

      if (action === 'succeed' && payJson.order?.status === 'PAID') {
        setConfirmedOrder(payJson.order);
        setStepIndex(3);
        onOrderCompleted?.(payJson.order.orderNumber, payJson.order);
      } else if (action === 'fail') {
        setPendingOrderId(null);
        setApiError('Test payment failed. Your listing reservation was released—you can retry safely.');
      } else if (action === 'cancel') {
        setPendingOrderId(null);
        setApiError('Payment cancelled. No charges were made and your cart is preserved.');
      }
    } catch (err) {
      setApiError(err.message || 'Something went wrong during checkout.');
    } finally {
      setLoading(false);
    }
  };

  const currentStep = STEPS[stepIndex];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-[#131E32] rounded border border-[#E2E8F0] dark:border-[#1E293B] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] shrink-0">
          <div className="flex items-center gap-2">
            <LockIcon size={16} className="text-[#0F3A5D] dark:text-[#38BDF8]" />
            <h2 id="checkout-modal-title" className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
              {currentStep.id === 'confirmation' ? 'Order Confirmed' : 'Secure Checkout'}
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

        {/* Animated Progress Indicator */}
        <div className="px-5 py-3 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131E32]">
          <div className="grid grid-cols-4 gap-2">
            {STEPS.map((s, idx) => {
              const isDone = idx < stepIndex;
              const isActive = idx === stepIndex;
              return (
                <div key={s.id} className="space-y-1.5">
                  <div className="h-1.5 rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 motion-reduce:transition-none ${
                        isDone || isActive ? 'bg-[#0F3A5D] dark:bg-[#38BDF8] w-full' : 'w-0'
                      }`}
                    />
                  </div>
                  <p
                    className={`text-[11px] font-semibold truncate ${
                      isActive
                        ? 'text-[#0F3A5D] dark:text-[#38BDF8]'
                        : isDone
                          ? 'text-[#0F172A] dark:text-[#F8FAFC]'
                          : 'text-[#94A3B8]'
                    }`}
                  >
                    {idx + 1}. {s.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 flex-1 space-y-4">
          {!user ? (
            <div className="text-center py-8 space-y-3">
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
                Sign in to complete your order
              </h3>
              <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                Your cart is saved. Sign in or create an account to use saved addresses and track your order.
              </p>
              <button
                type="button"
                onClick={onRequireAuth}
                className="px-5 py-2.5 rounded bg-[#0F3A5D] hover:bg-[#0A2840] text-white font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                Sign In / Create Account
              </button>
            </div>
          ) : (
            <>
              {apiError && (
                <div className="p-3 rounded bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                  {apiError}
                </div>
              )}

              {/* STEP 1: DELIVERY ADDRESS */}
              {stepIndex === 0 && (
                <form onSubmit={handleContinueToReview} className="space-y-4">
                  {savedAddresses.length > 0 && (
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-1.5">
                        <MapPinIcon size={14} className="text-[#C2410C]" />
                        <span>Saved Delivery Addresses</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {savedAddresses.map((addr) => (
                          <button
                            key={addr.id}
                            type="button"
                            onClick={() => handleSelectSavedAddress(addr.id)}
                            className={`text-left p-3 rounded border text-xs transition-colors ${
                              selectedAddressId === addr.id
                                ? 'border-[#0F3A5D] dark:border-[#38BDF8] bg-[#F8FAFC] dark:bg-[#0B1120]'
                                : 'border-[#E2E8F0] dark:border-[#1E293B]'
                            }`}
                          >
                            <p className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">{addr.fullName}</p>
                            <p className="text-[#64748B] truncate">{addr.streetAddress}</p>
                            <p className="text-[#64748B]">{addr.city}, {addr.state} - {addr.pinCode}</p>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => handleSelectSavedAddress('new')}
                          className={`text-left p-3 rounded border text-xs font-semibold transition-colors ${
                            selectedAddressId === 'new'
                              ? 'border-[#0F3A5D] dark:border-[#38BDF8] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F3A5D] dark:text-[#38BDF8]'
                              : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B]'
                          }`}
                        >
                          + Use a new delivery address
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] mb-1">Full Name *</label>
                      <input
                        name="fullName"
                        value={address.fullName}
                        onChange={handleAddressChange}
                        className="w-full px-3 py-2 text-xs rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]"
                        placeholder="Recipient full name"
                      />
                      {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] mb-1">Mobile Number *</label>
                      <input
                        name="phone"
                        value={address.phone}
                        onChange={handleAddressChange}
                        className="w-full px-3 py-2 text-xs rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]"
                        placeholder="10-digit Indian mobile"
                      />
                      {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] mb-1">Street Address *</label>
                    <input
                      name="streetAddress"
                      value={address.streetAddress}
                      onChange={handleAddressChange}
                      className="w-full px-3 py-2 text-xs rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]"
                      placeholder="House / Flat no., Building, Street"
                    />
                    {errors.streetAddress && <p className="text-[11px] text-red-600 mt-1">{errors.streetAddress}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] mb-1">City *</label>
                      <input
                        name="city"
                        value={address.city}
                        onChange={handleAddressChange}
                        className="w-full px-3 py-2 text-xs rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]"
                        placeholder="City"
                      />
                      {errors.city && <p className="text-[11px] text-red-600 mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] mb-1">State *</label>
                      <input
                        name="state"
                        value={address.state}
                        onChange={handleAddressChange}
                        className="w-full px-3 py-2 text-xs rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]"
                        placeholder="State"
                      />
                      {errors.state && <p className="text-[11px] text-red-600 mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] mb-1">PIN Code *</label>
                      <input
                        name="pinCode"
                        value={address.pinCode}
                        onChange={handleAddressChange}
                        className="w-full px-3 py-2 text-xs rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]"
                        placeholder="6-digit PIN"
                      />
                      {errors.pinCode && <p className="text-[11px] text-red-600 mt-1">{errors.pinCode}</p>}
                    </div>
                  </div>

                  {selectedAddressId === 'new' && (
                    <label className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                      <input
                        type="checkbox"
                        checked={saveAddress}
                        onChange={(e) => setSaveAddress(e.target.checked)}
                      />
                      <span>Save this address to my account</span>
                    </label>
                  )}

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded bg-[#0F3A5D] hover:bg-[#0A2840] dark:bg-[#38BDF8] dark:hover:bg-[#0284C7] text-white dark:text-[#0F172A] font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
                    >
                      <span>Review Order</span>
                      <ArrowRightIcon size={14} />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 2: REVIEW ORDER */}
              {stepIndex === 1 && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">Delivering to {address.fullName}</span>
                      <button
                        type="button"
                        onClick={() => setStepIndex(0)}
                        className="text-[#0F3A5D] dark:text-[#38BDF8] font-semibold hover:underline"
                      >
                        Change
                      </button>
                    </div>
                    <p className="text-[#64748B]">
                      {address.streetAddress}, {address.city}, {address.state} - {address.pinCode} · Phone: {address.phone}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-2.5 rounded border border-[#E2E8F0] dark:border-[#1E293B]"
                      >
                        <div className="w-10 h-14 rounded overflow-hidden shrink-0">
                          <BookCover book={item} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display font-bold text-xs text-[#0F172A] dark:text-[#F8FAFC] truncate">{item.title}</p>
                          <p className="text-[11px] text-[#64748B] truncate">{item.author} · Qty: 1</p>
                        </div>
                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          {formatPrice(item.retailPrice || item.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#64748B]">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#64748B]">
                      <span>Courier Delivery</span>
                      <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {shippingFee === 0 ? 'Included' : formatPrice(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      <span>Total Payable</span>
                      <span>{formatPrice(finalTotal)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStepIndex(0)}
                      className="px-4 py-2 rounded border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStepIndex(2)}
                      className="px-5 py-2.5 rounded bg-[#0F3A5D] hover:bg-[#0A2840] dark:bg-[#38BDF8] dark:hover:bg-[#0284C7] text-white dark:text-[#0F172A] font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
                    >
                      <span>Continue to Payment</span>
                      <ArrowRightIcon size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: PAYMENT (DEVELOPMENT SANDBOX) */}
              {stepIndex === 2 && (
                <div className="space-y-4">
                  <div className="p-3 rounded bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200">
                    <strong>Development Sandbox Mode:</strong> No live payment gateway is configured. Use the test controls below to simulate payment verification.
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-1.5">
                      <CreditCardIcon size={14} className="text-[#0F3A5D] dark:text-[#38BDF8]" />
                      <span>Select Payment Method</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'upi', label: 'UPI' },
                        { id: 'card', label: 'Credit / Debit Card' },
                        { id: 'netbanking', label: 'Net Banking' },
                        { id: 'cod', label: 'Cash on Delivery' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id)}
                          className={`p-2.5 rounded border text-xs font-semibold text-left transition-colors ${
                            paymentMethod === m.id
                              ? 'border-[#0F3A5D] dark:border-[#38BDF8] bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F3A5D] dark:text-[#38BDF8]'
                              : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-xs">
                    <span className="text-[#64748B]">Server-verified total</span>
                    <span className="text-lg font-bold font-display text-[#0F172A] dark:text-[#F8FAFC]">{formatPrice(finalTotal)}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => setStepIndex(1)}
                      className="px-4 py-2.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handlePaymentAction('fail')}
                      className="px-3 py-2.5 rounded border border-red-300 dark:border-red-900 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-50"
                    >
                      Simulate Failure
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handlePaymentAction('cancel')}
                      className="px-3 py-2.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold text-[#64748B] hover:text-[#0F172A] disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handlePaymentAction('succeed')}
                      className="flex-1 px-4 py-2.5 rounded bg-[#0F3A5D] hover:bg-[#0A2840] dark:bg-[#38BDF8] dark:hover:bg-[#0284C7] text-white dark:text-[#0F172A] font-semibold text-xs uppercase tracking-wider disabled:opacity-50 transition-colors"
                    >
                      {loading ? 'Verifying...' : 'Complete Test Payment'}
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: CONFIRMATION */}
              {stepIndex === 3 && confirmedOrder && (
                <div className="text-center space-y-5 py-2 animate-fadeIn motion-reduce:animate-none">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircleIcon size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0F172A] dark:text-[#F8FAFC]">
                      Order Confirmed
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1">
                      Reference: <strong className="text-[#0F172A] dark:text-[#F8FAFC]">{confirmedOrder.orderNumber}</strong> · Status: <strong className="text-emerald-700 dark:text-emerald-400">{confirmedOrder.status}</strong>
                    </p>
                  </div>

                  <div className="text-left p-3.5 rounded bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] text-xs space-y-2">
                    <p className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">Delivery Address</p>
                    <p className="text-[#64748B]">
                      {address.fullName} · {address.streetAddress}, {address.city}, {address.state} - {address.pinCode}
                    </p>
                    <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B] flex justify-between font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      <span>Total Paid</span>
                      <span>{formatPrice(confirmedOrder.totalAmountPaise / 100)}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onViewOrders?.();
                      }}
                      className="px-5 py-2.5 rounded bg-[#0F3A5D] hover:bg-[#0A2840] dark:bg-[#38BDF8] dark:hover:bg-[#0284C7] text-white dark:text-[#0F172A] font-semibold text-xs uppercase tracking-wider transition-colors"
                    >
                      View Order
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
