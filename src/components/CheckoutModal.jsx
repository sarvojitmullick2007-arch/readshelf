import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, Truck, MapPin, Package, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CheckoutModal({
  isOpen,
  onClose,
  checkoutData,
  onOrderCompleted
}) {
  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: 'Alex Reader',
    email: 'alex.reader@example.com',
    address: '742 Evergreen Terrace',
    city: 'Springfield',
    zip: '97477',
    paymentMethod: 'card',
    cardNumber: '•••• •••• •••• 4242',
    deliveryMethod: 'standard'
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
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch {
        // safe fallback
      }

      onOrderCompleted(generatedOrderId);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-stone-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              {step === 'form' ? 'Secure Checkout' : 'Order Confirmed!'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          {step === 'form' ? (
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Order Summary Pill */}
              <div className="p-4 rounded-2xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between text-xs text-stone-500 dark:text-slate-400">
                  <span>Purchasing {checkoutData.cartItems.reduce((acc, i) => acc + i.quantity, 0)} books from verified readers</span>
                  <span>Total Amount</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <div className="flex -space-x-2 overflow-hidden py-1">
                    {checkoutData.cartItems.slice(0, 4).map(item => (
                      <span key={item.id} className="inline-block h-8 w-8 rounded-lg ring-2 ring-white dark:ring-slate-900 bg-amber-500 text-[10px] text-white font-bold flex items-center justify-center">
                        {item.title.charAt(0)}
                      </span>
                    ))}
                    {checkoutData.cartItems.length > 4 && (
                      <span className="inline-block h-8 w-8 rounded-lg ring-2 ring-white dark:ring-slate-900 bg-stone-400 text-xs text-white font-bold flex items-center justify-center">
                        +{checkoutData.cartItems.length - 4}
                      </span>
                    )}
                  </div>
                  <span className="text-2xl font-black text-slate-900 dark:text-white">
                    ${checkoutData.finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-stone-500 dark:text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Delivery Address
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={shippingInfo.fullName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                      Email Address (for tracking updates)
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={shippingInfo.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={shippingInfo.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                      Postal Code / ZIP
                    </label>
                    <input
                      type="text"
                      name="zip"
                      required
                      value={shippingInfo.zip}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-slate-800 rounded-xl border border-stone-200 dark:border-slate-700 text-slate-800 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-wider font-bold text-stone-500 dark:text-slate-400 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" />
                  Payment Method
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {['card', 'apple', 'cash'].map((method) => (
                    <button
                      type="button"
                      key={method}
                      onClick={() => setShippingInfo(prev => ({ ...prev, paymentMethod: method }))}
                      className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                        shippingInfo.paymentMethod === method
                          ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                          : 'border-stone-200 dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:border-amber-300'
                      }`}
                    >
                      {method === 'card' && '💳 Card'}
                      {method === 'apple' && ' Apple Pay'}
                      {method === 'cash' && '🤝 Cash on Pickup'}
                    </button>
                  ))}
                </div>

                {shippingInfo.paymentMethod === 'card' && (
                  <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 space-y-2 text-xs">
                    <div>
                      <span className="text-stone-400 block mb-1">Card Number</span>
                      <input
                        type="text"
                        disabled
                        value="•••• •••• •••• 4242 (Simulated Test Card)"
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 rounded-lg border border-stone-200 dark:border-slate-700 font-mono text-stone-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-2xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-bold text-sm shadow-xl shadow-amber-600/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Authorizing Secure Payment...</span>
                    </div>
                  ) : (
                    <>
                      <span>Pay ${checkoutData.finalTotal.toFixed(2)} & Complete Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          ) : (
            /* Order Success Receipt */
            <div className="text-center py-6 space-y-6 animate-scale-in">
              <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Payment Authorized
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
                  Thank You for Your Order!
                </h3>
                <p className="text-sm text-stone-500 dark:text-slate-400 mt-1">
                  Order <strong>#{orderId}</strong> has been sent to sellers for immediate packaging.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="max-w-md mx-auto p-4 rounded-2xl bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-left text-xs space-y-2">
                <div className="flex justify-between border-b border-stone-200 dark:border-slate-700 pb-2 font-semibold text-slate-800 dark:text-white">
                  <span>Delivering to</span>
                  <span>{shippingInfo.fullName}</span>
                </div>
                <div className="flex justify-between text-stone-500 dark:text-slate-400">
                  <span>Destination</span>
                  <span>{shippingInfo.address}, {shippingInfo.city}</span>
                </div>
                <div className="flex justify-between text-stone-500 dark:text-slate-400">
                  <span>Estimated Dispatch</span>
                  <span className="font-medium text-emerald-600">Within 24 hours</span>
                </div>
                <div className="flex justify-between text-stone-500 dark:text-slate-400">
                  <span>Confirmation sent to</span>
                  <span>{shippingInfo.email}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-stone-100 font-bold text-sm shadow-md transition-all active:scale-95"
              >
                Back to ReadShelf Marketplace
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
