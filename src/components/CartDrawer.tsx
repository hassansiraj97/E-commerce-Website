import React, { useState } from 'react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, ShieldCheck, CreditCard, ChevronRight, CheckCircle2, Ticket } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (customerDetails: { name: string; email: string; address: string }, discountCodeApplied?: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = appliedDiscount ? (subtotal * appliedDiscount.percent) / 100 : 0;
  const total = subtotal - discountAmount;

  const handleApplyCoupon = () => {
    setCouponError('');
    const code = couponCode.toUpperCase().trim();
    if (code === 'AUTOMATE20') {
      setAppliedDiscount({ code: 'AUTOMATE20', percent: 20 });
      setCouponCode('');
    } else if (code === 'FREESHIP') {
      // Just a placeholder promo
      setAppliedDiscount({ code: 'FREESHIP', percent: 10 });
      setCouponCode('');
    } else {
      setCouponError('Invalid voucher code. Try AUTOMATE20');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !address) return;

    // Trigger order placement callback to app root
    onPlaceOrder({ name, email, address }, appliedDiscount?.code);
    setCheckoutStep('success');
  };

  const resetDrawer = () => {
    setCheckoutStep('cart');
    setName('');
    setEmail('');
    setAddress('');
    setAppliedDiscount(null);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden font-sans">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        />

        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="w-screen max-w-md bg-white shadow-xl flex flex-col h-full border-l border-gray-200 rounded-none"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-4 h-4 text-slate-800" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  {checkoutStep === 'cart' && 'Your Hardware Cart'}
                  {checkoutStep === 'shipping' && 'Secure Checkout'}
                  {checkoutStep === 'success' && 'Order Confirmed!'}
                </h2>
              </div>
              <button
                onClick={resetDrawer}
                className="p-1.5 rounded-none border border-gray-100 hover:bg-gray-100 text-slate-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === 'cart' && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="bg-gray-50 p-6 rounded-none border border-gray-100 mb-4 text-gray-400">
                        <ShoppingBag className="w-12 h-12" />
                      </div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">Cart is empty</h3>
                      <p className="text-xs text-gray-400 mt-1 max-w-[240px] font-light">
                        Choose from our premium retail automation scanners, printers, and cash drawers.
                      </p>
                      <button
                        onClick={onClose}
                        className="mt-6 px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-none uppercase tracking-widest transition-all cursor-pointer border border-slate-950"
                      >
                        Start Shopping
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Cart Items List */}
                      {cartItems.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center space-x-4 p-3 border border-gray-100 rounded-none hover:border-gray-300 transition-all bg-white shadow-xs"
                        >
                          <div className="w-16 h-16 bg-gray-50 border border-gray-100 p-2 rounded-none flex items-center justify-center flex-shrink-0">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-slate-800 truncate">
                              {item.product.name}
                            </h4>
                            <span className="text-[9px] font-bold text-gray-400 block mb-1.5 uppercase tracking-wider">
                              {item.product.brand}
                            </span>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-900">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>

                              {/* Quantity selectors */}
                              <div className="flex items-center space-x-1 border border-gray-200 rounded-none p-1 bg-gray-50 scale-90">
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                  className="w-5 h-5 flex items-center justify-center bg-white rounded-none border border-gray-200 text-slate-600 hover:bg-gray-50"
                                >
                                  -
                                </button>
                                <span className="w-6 text-center text-xs font-bold text-slate-700">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                  className="w-5 h-5 flex items-center justify-center bg-white rounded-none border border-gray-200 text-slate-600 hover:bg-gray-50"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1.5 text-gray-400 hover:text-rose-600 rounded-none border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}

                      {/* Coupon Codes Section */}
                      <div className="pt-4 border-t border-gray-100">
                        <div className="flex items-center space-x-2 mb-2">
                          <Ticket className="w-4 h-4 text-slate-800" />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-700">Voucher / Promo Code</span>
                        </div>
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            placeholder="Try AUTOMATE20"
                            className="flex-1 px-3 py-2 border border-gray-200 rounded-none text-xs focus:outline-none focus:border-slate-800 uppercase font-sans font-medium"
                          />
                          <button
                            onClick={handleApplyCoupon}
                            className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border border-slate-950"
                          >
                            Apply
                          </button>
                        </div>
                        {couponError && (
                          <span className="text-[10px] text-rose-500 font-semibold block mt-1.5 pl-1">
                            {couponError}
                          </span>
                        )}
                        {appliedDiscount && (
                          <div className="mt-2 inline-flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-none text-xs font-bold uppercase tracking-wide">
                            <span>Code Applied: {appliedDiscount.code} ({appliedDiscount.percent}% OFF)</span>
                            <button
                              onClick={() => setAppliedDiscount(null)}
                              className="text-emerald-800 hover:text-rose-600 ml-1"
                            >
                              ×
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}

              {checkoutStep === 'shipping' && (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Full Name / Business Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe / Retail Store Inc."
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-none text-xs focus:outline-none focus:border-slate-800 bg-white placeholder:text-gray-300 font-light"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@yourbusiness.com"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-none text-xs focus:outline-none focus:border-slate-800 bg-white placeholder:text-gray-300 font-light"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Shipping / Delivery Address
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="123 Retail Commerce Way, Suite 400, Chicago IL 60601"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-none text-xs focus:outline-none focus:border-slate-800 bg-white placeholder:text-gray-300 font-light"
                    />
                  </div>

                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-none">
                    <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest block mb-2.5 flex items-center">
                      <CreditCard className="w-4 h-4 mr-1.5 text-slate-800" /> Payment Information (Simulation)
                    </span>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Card Number</label>
                        <input
                          disabled
                          type="text"
                          value={cardNumber}
                          className="w-full px-3 py-1.5 border border-gray-200 rounded-none text-xs bg-gray-100 text-slate-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Exp Date</label>
                          <input
                            disabled
                            type="text"
                            value="12/28"
                            className="w-full px-3 py-1.5 border border-gray-200 rounded-none text-xs bg-gray-100 text-slate-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">CVC</label>
                          <input
                            disabled
                            type="text"
                            value="321"
                            className="w-full px-3 py-1.5 border border-gray-200 rounded-none text-xs bg-gray-100 text-slate-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-relaxed bg-gray-50 border border-gray-200 p-3 rounded-none flex items-start">
                    <ShieldCheck className="w-4 h-4 text-slate-500 mr-1.5 flex-shrink-0 mt-0.5" />
                    <span>
                      Secure checkout. Your billing data is fully secured using modern development protocols. This is a sandbox order.
                    </span>
                  </div>

                  <div className="pt-4 flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="flex-1 py-3 border border-gray-200 text-slate-700 rounded-none text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-all cursor-pointer"
                    >
                      Back To Cart
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer border border-slate-950 shadow-xs"
                    >
                      Place Order
                    </button>
                  </div>
                </form>
              )}

              {checkoutStep === 'success' && (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-none text-emerald-700 mb-4">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-800">Order Placed!</h3>
                  <p className="text-xs text-slate-500 mt-2 font-light">
                    Thank you for shopping at The Retail Automation.
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1 max-w-[280px] leading-relaxed font-light">
                    Your order details have been sent to our back office. Business owners can inspect this order under the **Admin Back-Office Panel**.
                  </p>
                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-none w-full text-left mt-6">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block mb-1">
                      Customer Details
                    </span>
                    <span className="text-xs font-bold text-slate-700 block">{name}</span>
                    <span className="text-xs text-slate-500 block">{email}</span>
                    <span className="text-[9px] text-slate-400 block mt-2 font-bold uppercase tracking-widest">
                      Estimated Delivery
                    </span>
                    <span className="text-xs text-emerald-700 font-bold block uppercase tracking-wider">
                      3-4 Business Days (Insured Express)
                    </span>
                  </div>

                  <button
                    onClick={resetDrawer}
                    className="mt-8 w-full py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border border-slate-950 shadow-xs"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Footer Summary (if in Cart mode) */}
            {checkoutStep !== 'success' && cartItems.length > 0 && (
              <div className="border-t border-gray-200 p-6 bg-gray-50/50 font-sans">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-700">${subtotal.toFixed(2)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-xs text-emerald-700">
                      <span>Discount ({appliedDiscount?.percent}%)</span>
                      <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Shipping</span>
                    <span className="font-semibold text-emerald-700 uppercase">FREE</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Estimated Tax (8%)</span>
                    <span className="font-semibold text-slate-700">${(total * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">Total</span>
                    <span className="text-base font-bold text-slate-900">
                      ${(total * 1.08).toFixed(2)}
                    </span>
                  </div>
                </div>

                {checkoutStep === 'cart' && (
                  <button
                    onClick={() => setCheckoutStep('shipping')}
                    className="w-full py-4 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-1.5 shadow-xs transition-all cursor-pointer border border-slate-950"
                  >
                    <span>Proceed To Checkout</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
