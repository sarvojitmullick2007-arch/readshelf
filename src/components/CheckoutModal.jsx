import React, { useState } from 'react';
import { 
  CloseIcon, 
  CheckCircleIcon, 
  ShieldCheckIcon, 
  CreditCardIcon, 
  MapPinIcon, 
  ArrowRightIcon 
} from './icons';
import { formatPrice } from '../utils/currency';
import confetti from 'canvas-confetti';

export default function CheckoutModal({
  isOpen,
  onClose,
  checkoutData,
  onOrderCompleted
}) {
  const [step, setStep] = useState('form');
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: 'Alex Reader',
    email: 'alex.reader@example.com',
    address: '742 Heritage Lane',
    city: 'Mumbai',
    zip: '400001',
    paymentMethod: 'card',
    cardNumber: '•••• •••• •••• 4242'
  });

  if (!isOpen || !checkoutData) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const generatedOrderId = `RS-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedOrderId);
      setStep('success');

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.5 }
        });
      } catch {
        // safe fallback
      }

      onOrderCompleted(generatedOrderId);
    }, 1200);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div 
        className="relative w-full max-w-2xl bg-[#faf8f5] dark:bg-[#15181d] rounded-lg border border-[#ded7c8] dark:border-[#2c333d] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#ded7c8] dark:border-[#2c333d] bg-[#f4f0e8] dark:bg-[#181b20] shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon size={18} className="text-[#b45309]" />
            <h2 id="checkout-modal-title" className="font-display font-bold text-base text-[#1c1917] dark:text-[#f4f2ed]">
              {step === 'form' ? 'Escrow Protected Checkout' : 'Order Authorized'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded border border-transparent hover:border-[#ded7c8] dark:hover:border-[#2c333d] text-stone-500 hover:text-stone-900 dark:hover:text-white"
            aria-label="Close dialog"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          {step === 'form' ? (
            <form onSubmit={handleSubmitOrder} className="space-y-5">
              
              {/* Order Summary Box */}
              <div className="p-3.5 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] space-y-2">
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Purchasing {checkoutData.cartItems.reduce((acc, i) => acc + i.quantity, 0)} verified volumes</span>
                  <span className="font-semibold text-stone-700 dark:text-stone-300">Total Settlement</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <div className="flex items-center gap-1.5 overflow-hidden py-1">
                    {checkoutData.cartItems.map((item) => (
                      <span 
                        key={item.id} 
                        className="inline-block px-2 py-0.5 rounded bg-[#ede8dd] dark:bg-[#20252c] text-[10px] font-semibold text-[#1c1917] dark:text-[#f4f2ed] border border-[#ded7c8] dark:border-[#2c333d]"
                      >
                        {item.title.substring(0, 16)}...
                      </span>
                    ))}
                  </div>
                  <span className="text-xl sm:text-2xl font-bold font-display text-[#1c1917] dark:text-[#f4f2ed]">
                    {formatPrice(checkoutData.finalTotal)}
                  </span>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
                  <MapPinIcon size={14} />
                  Delivery & Shipping Address
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-full-name" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                      Full Legal Name
                    </label>
                    <input
                      id="checkout-full-name"
                      type="text"
                      name="fullName"
                      required
                      value={shippingInfo.fullName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-email" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                      Email for Tracking Waybill
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      name="email"
                      required
                      value={shippingInfo.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                    Street Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    name="address"
                    required
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-city" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                      City
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      name="city"
                      required
                      value={shippingInfo.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-zip" className="text-xs font-semibold text-[#1c1917] dark:text-[#f4f2ed] block mb-1">
                      Postal Code / PIN
                    </label>
                    <input
                      id="checkout-zip"
                      type="text"
                      name="zip"
                      required
                      value={shippingInfo.zip}
                      onChange={handleInputChange}
                      className="w-full px-3 py-1.5 text-xs bg-[#f5f2eb] dark:bg-[#181b20] rounded border border-[#ded7c8] dark:border-[#2c333d] text-[#1c1917] dark:text-[#f4f2ed] focus:outline-none focus:border-[#b45309]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
                  <CreditCardIcon size={14} />
                  Payment Instrument
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'card', label: 'Payment Card' },
                    { id: 'upi', label: 'Instant UPI' },
                    { id: 'cash', label: 'Cash on Delivery' }
                  ].map((m) => (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setShippingInfo(prev => ({ ...prev, paymentMethod: m.id }))}
                      className={`p-2.5 rounded border text-xs font-semibold text-center ${
                        shippingInfo.paymentMethod === m.id
                          ? 'border-[#b45309] bg-[#ede8dd] dark:bg-[#20252c] text-[#b45309]'
                          : 'border-[#ded7c8] dark:border-[#2c333d] bg-[#f5f2eb] dark:bg-[#181b20] text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] space-y-1 text-xs">
                  <span className="text-stone-500 block text-[10px] uppercase font-bold">Authorized Account Token</span>
                  <input
                    type="text"
                    disabled
                    value="•••• •••• •••• 4242 (Simulated Escrow Sandbox)"
                    className="w-full px-2.5 py-1.5 bg-[#faf8f5] dark:bg-[#15181d] rounded border border-[#ded7c8] dark:border-[#2c333d] font-mono text-stone-500 text-xs"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded bg-[#b45309] hover:bg-[#92400e] disabled:opacity-60 text-[#faf8f5] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 border-2 border-[#faf8f5] border-t-transparent rounded-full animate-spin" />
                      <span>Authorizing Escrow Settlement...</span>
                    </div>
                  ) : (
                    <>
                      <span>Authorize {formatPrice(checkoutData.finalTotal)}</span>
                      <ArrowRightIcon size={14} />
                    </>
                  )}
                </button>
              </div>

            </form>
          ) : (
            /* Order Success Receipt */
            <div className="text-center py-6 space-y-5">
              <div className="w-14 h-14 rounded bg-[#ede8dd] dark:bg-[#20252c] text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto border border-[#ded7c8] dark:border-[#2c333d]">
                <CheckCircleIcon size={28} />
              </div>

              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 px-2.5 py-0.5 rounded mb-2">
                  Escrow Funds Locked
                </span>
                <h3 className="font-display font-bold text-2xl text-[#1c1917] dark:text-[#f4f2ed]">
                  Order Successfully Authorized
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Order ID: <strong className="font-mono text-[#1c1917] dark:text-[#f4f2ed]">#{orderId}</strong>. Sellers have been notified for immediate dispatch.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="max-w-md mx-auto p-4 rounded bg-[#f5f2eb] dark:bg-[#181b20] border border-[#ded7c8] dark:border-[#2c333d] text-left text-xs space-y-2">
                <div className="flex justify-between border-b border-[#ded7c8] dark:border-[#2c333d] pb-1.5 font-semibold text-[#1c1917] dark:text-[#f4f2ed]">
                  <span>Recipient</span>
                  <span>{shippingInfo.fullName}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Destination</span>
                  <span>{shippingInfo.address}, {shippingInfo.city}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Inspection Window</span>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-400">48 Hours post-delivery</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Waybill Notification</span>
                  <span>{shippingInfo.email}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded bg-[#1c1917] hover:bg-[#2c2724] text-[#faf8f5] dark:bg-[#f4f2ed] dark:text-[#121417] font-semibold text-xs uppercase tracking-wider"
              >
                Return to Marketplace
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
