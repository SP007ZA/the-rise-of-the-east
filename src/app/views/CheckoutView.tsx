/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, CreditCard, Ship, CheckCircle2, QrCode, Trash2, ArrowRight, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { Order, User } from '../types';

interface CheckoutViewProps {
  cartItems: any[];
  onUpdateCartQty: (itemId: string, qty: number) => void;
  onRemoveCartItem: (itemId: string) => void;
  currentUser: User | null;
  onClearCart: () => void;
  onNavigate: (view: string) => void;
  onOrderSuccess: (order: Order) => void;
}

export default function CheckoutView({
  cartItems,
  onUpdateCartQty,
  onRemoveCartItem,
  currentUser,
  onClearCart,
  onNavigate,
  onOrderSuccess
}: CheckoutViewProps) {
  // Order Form State
  const [email, setEmail] = useState<string>(currentUser?.email || '');
  const [name, setName] = useState<string>(currentUser?.name || '');
  const [address, setAddress] = useState<string>('');
  const [cardNum, setCardNum] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvv, setCardCvv] = useState<string>('');
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Auto populate if user logged in
  React.useEffect(() => {
    if (currentUser) {
      setEmail(currentUser.email);
      setName(currentUser.name);
    }
  }, [currentUser]);

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const isMember = currentUser?.role !== 'guest';
  const hasMerch = cartItems.some(i => i.type === 'merchandise');
  
  // 10% Member discount on merchandise only
  const merchTotal = cartItems.reduce((acc, item) => {
    if (item.type === 'merchandise') return acc + item.price * item.quantity;
    return acc;
  }, 0);
  const discount = isMember ? merchTotal * 0.1 : 0;
  
  const shipping = hasMerch ? 15 : 0;
  const total = subtotal - discount + shipping;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      setError('Please provide a valid name and email address.');
      return;
    }
    
    if (hasMerch && !address) {
      setError('A physical shipping address is required for apparel dispatch.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const itemsPayload = cartItems.map(item => ({
        productId: item.productId,
        productName: item.productName,
        variantName: item.variantName,
        eventId: item.eventId,
        ticketTypeId: item.ticketTypeId,
        ticketTypeName: item.ticketTypeName,
        quantity: item.quantity,
        price: item.price,
        type: item.type
      }));

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser?.id,
          userEmail: email,
          userName: name,
          items: itemsPayload,
          shippingAddress: address || undefined,
          paymentMethod: `Visa ending in ${cardNum.slice(-4) || '4242'}`
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Checkout process failed.');
      }

      const orderData: Order = await response.json();
      setCreatedOrder(orderData);
      onOrderSuccess(orderData);
      onClearCart();
    } catch (err: any) {
      setError(err.message || 'Failed to execute checkout.');
    } finally {
      setLoading(false);
    }
  };

  if (createdOrder) {
    /* ORDER CONFIRMATION QR SCREEN */
    return (
      <div id="checkout-confirmation" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6] flex flex-col justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 p-8 md:p-12 text-center shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-sm"
        >
          <CheckCircle2 size={48} className="text-emerald-600 mx-auto mb-6" />
          <span className="text-[10px] font-mono text-[#8c763f] uppercase tracking-widest block mb-2 font-bold font-semibold">ROTE CONCIERGE TRANSACTION SECURED</span>
          <h1 className="text-3xl font-bold text-black dark:text-white uppercase tracking-wider mb-6">TRANSACTION SUCCESSFUL</h1>
          <p className="text-xs text-[#555555] dark:text-zinc-300 font-light leading-relaxed mb-8 max-w-lg mx-auto">
            Your transaction has been written to the ROTE registry database. Below is your official encrypted high-definition digital receipt and entrance QR ticket.
          </p>

          {/* QR Code Graphic Representation */}
          <div className="bg-[#F9F8F6] dark:bg-[#0E0E0E] p-6 inline-block mb-8 border border-black/5 dark:border-white/5 rounded-sm shadow-inner-sm">
            {/* Visual simulation of QR Ticket */}
            <div className="w-40 h-40 bg-zinc-900 flex flex-col justify-center items-center text-center p-4 relative overflow-hidden rounded-sm">
              <QrCode size={120} className="text-white opacity-80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_40%,_black_100%)]" />
              <span className="absolute bottom-2 left-0 right-0 text-[8px] font-mono text-zinc-500 uppercase">ROTE CHRONICLE QR</span>
            </div>
          </div>

          <div className="bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 p-6 text-left space-y-4 max-w-md mx-auto mb-8 rounded-sm shadow-inner-sm">
            <div className="flex justify-between text-xs font-mono border-b border-black/5 dark:border-white/5 pb-2 text-[#707070] dark:text-zinc-400 font-bold">
              <span>ORDER REFERENCE</span>
              <span className="text-black dark:text-white">{createdOrder.id}</span>
            </div>
            <div className="flex justify-between text-xs font-mono border-b border-black/5 dark:border-white/5 pb-2 text-[#707070] dark:text-zinc-400 font-bold">
              <span>ATTENDEE REGISTRY</span>
              <span className="text-black dark:text-white">{createdOrder.userName}</span>
            </div>
            <div className="flex justify-between text-xs font-mono border-b border-black/5 dark:border-white/5 pb-2 text-[#707070] dark:text-zinc-400 font-bold">
              <span>CHANNEL EMAIL</span>
              <span className="text-black dark:text-white">{createdOrder.userEmail}</span>
            </div>
            {createdOrder.shippingAddress && (
              <div className="flex justify-between text-xs font-mono border-b border-black/5 dark:border-white/5 pb-2 text-[#707070] dark:text-zinc-400 font-bold">
                <span>SHIPPING DISPATCH</span>
                <span className="text-black dark:text-white truncate max-w-[200px]">{createdOrder.shippingAddress}</span>
              </div>
            )}
            <div className="flex justify-between text-xs font-mono pt-2 text-[#707070] dark:text-zinc-400 font-bold">
              <span>TOTAL TRANSACTION</span>
              <span className="text-black dark:text-white text-sm">R{createdOrder.total} ZAR</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              id="confirm-continue-shopping"
              onClick={() => onNavigate('home')}
              className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black text-xs font-mono tracking-widest uppercase hover:bg-black/90 dark:hover:bg-zinc-200 transition-colors rounded-sm shadow-sm font-bold cursor-pointer"
            >
              RETURN TO CORE SITE
            </button>
            <button
              id="confirm-go-account"
              onClick={() => onNavigate('account')}
              className="px-8 py-3 bg-white dark:bg-[#121212] text-[#707070] dark:text-zinc-300 border border-black/10 dark:border-white/10 text-xs font-mono tracking-widest uppercase hover:text-black dark:hover:text-white hover:border-black/30 dark:hover:border-white/30 transition-colors rounded-sm shadow-sm font-bold cursor-pointer"
            >
              VIEW MY TICKETS & CODES
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div id="checkout-view" className="w-full min-h-screen py-32 px-6 md:px-12 bg-transparent text-[#1A1A1A] dark:text-[#F3F4F6]">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => onNavigate('store')}
          className="flex items-center gap-2 text-xs font-mono text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors uppercase mb-12 font-bold cursor-pointer"
        >
          <ArrowLeft size={16} /> CONTINUE BROWSING
        </button>

        <h1 className="text-3xl md:text-5xl font-bold text-black dark:text-white uppercase tracking-wide mb-12 border-b border-black/5 dark:border-white/5 pb-6">
          TRANSACTION CHECKOUT
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 rounded-sm shadow-md">
            <ShoppingBag className="text-[#A0A0A0] mx-auto mb-4" size={48} />
            <span className="text-xs font-mono text-[#A0A0A0] dark:text-zinc-500 uppercase tracking-widest block mb-6 font-bold">
              YOUR TRANSACTION BAG IS EMPTY.
            </span>
            <button
              id="empty-go-store"
              onClick={() => onNavigate('store')}
              className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black text-xs font-mono tracking-widest uppercase hover:bg-black/90 dark:hover:bg-zinc-200 rounded-sm shadow-sm font-bold cursor-pointer"
            >
              EXPLORE ATELIER MERCHANDISE
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT COLUMN: checkout configuration form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 p-6 md:p-10 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
              <span className="text-[10px] font-mono text-[#8c763f] uppercase tracking-widest block mb-4 font-bold">
                TRANSACTION CONFIGURATION
              </span>
              
              {error && (
                <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 text-rose-800 dark:text-rose-400 text-xs font-mono uppercase tracking-widest text-center rounded-sm font-bold">
                  {error}
                </div>
              )}

              <form onSubmit={handleCheckoutSubmit} className="space-y-8">
                {/* User metadata */}
                <div className="space-y-4">
                  <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest border-b border-black/5 dark:border-white/5 pb-2 font-bold">
                    01. REGISTRY IDENTIFICATION
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-wider block mb-1 font-bold">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. John Miller"
                        className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-wider block mb-1 font-bold">
                        COMMUNICATION EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="address@domain.com"
                        className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping info (only if merchandise included) */}
                {hasMerch && (
                  <div className="space-y-4">
                    <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest border-b border-black/5 dark:border-white/5 pb-2 flex items-center gap-2 font-bold">
                      <Ship size={14} /> 02. APPAREL DISPATCH ADDRESS
                    </h3>
                    <div>
                      <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-wider block mb-1 font-bold">
                        PHYSICAL SHIPPING LOCATION
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="STREET ADDRESS, CITY, POSTAL CODE, COUNTRY"
                        className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white placeholder-zinc-400 focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                      />
                    </div>
                  </div>
                )}

                {/* Payment detail card */}
                <div className="space-y-4">
                  <h3 className="text-xs font-mono text-black dark:text-white uppercase tracking-widest border-b border-black/5 dark:border-white/5 pb-2 flex items-center gap-2 font-bold">
                    <CreditCard size={14} /> {hasMerch ? '03.' : '02.'} SECURE PAYMENT MATRIX
                  </h3>
                  <div>
                    <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-wider block mb-1 font-bold">
                      CREDIT CARD CHANNEL
                    </label>
                    <input
                      type="text"
                      required
                      value={cardNum}
                      onChange={(e) => setCardNum(e.target.value)}
                      placeholder="4111 2222 3333 4444"
                      className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white placeholder-zinc-400 focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-wider block mb-1 font-bold">
                        EXPIRATION
                      </label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM / YY"
                        className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white placeholder-zinc-400 focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-wider block mb-1 font-bold">
                        SECURE CVV
                      </label>
                      <input
                        type="password"
                        required
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        maxLength={4}
                        className="w-full px-4 py-3 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/10 dark:border-white/10 text-xs font-mono text-black dark:text-white placeholder-zinc-400 focus:outline-none focus:border-black/30 dark:focus:border-white/30 rounded-sm"
                      />
                    </div>
                  </div>
                </div>

                <button
                  id="checkout-finalize-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-mono text-xs font-bold tracking-widest uppercase hover:bg-black/90 dark:hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 rounded-sm shadow-md cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" /> WRITING SECURE MATRIX TRANSACTION...
                    </>
                  ) : (
                    <>
                      EXECUTE TRANSACTION (R{total.toFixed(1)} ZAR) <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* RIGHT COLUMN: transaction items summary & calculations */}
            <div className="lg:col-span-5 bg-[#F9F8F6] dark:bg-[#0E0E0E] border border-black/5 dark:border-white/5 p-6 md:p-8 space-y-6 rounded-sm shadow-inner-sm">
              <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase tracking-widest block border-b border-black/5 dark:border-white/5 pb-3 font-bold">
                TRANSACTION BAG SUMMARY
              </span>

              {/* Items List */}
              <div className="divide-y divide-black/5 dark:divide-white/5 overflow-y-auto max-h-[300px] pr-2 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="pt-4 first:pt-0 flex justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="text-xs font-mono text-black dark:text-white uppercase tracking-wider leading-relaxed font-bold">
                        {item.productName || item.ticketTypeName}
                      </h4>
                      {item.variantName && (
                        <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 uppercase block mt-0.5 font-bold">
                          SPEC: {item.variantName}
                        </span>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] font-mono text-[#707070] dark:text-zinc-400 font-bold">QTY:</span>
                        <div className="flex items-center border border-black/10 dark:border-white/10 bg-white dark:bg-[#121212] text-[10px] rounded-sm shadow-sm">
                          <button
                            onClick={() => onUpdateCartQty(item.id, item.quantity - 1)}
                            className="px-2 py-0.5 font-mono text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2 py-0.5 font-mono text-black dark:text-white font-bold">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateCartQty(item.id, item.quantity + 1)}
                            className="px-2 py-0.5 font-mono text-[#707070] dark:text-zinc-400 hover:text-black dark:hover:text-white font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex flex-col justify-between items-end">
                      <button
                        id={`remove-cart-item-${item.id}`}
                        onClick={() => onRemoveCartItem(item.id)}
                        className="text-[#707070] dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors p-1 cursor-pointer"
                        title="Remove Item"
                      >
                        <Trash2 size={12} />
                      </button>
                      <span className="text-xs font-mono text-black dark:text-white font-bold mt-2">
                        R{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Calculations Block */}
              <div className="border-t border-black/5 dark:border-white/5 pt-6 space-y-3">
                <div className="flex justify-between text-xs font-mono text-[#707070] dark:text-zinc-400 font-semibold">
                  <span>SUBTOTAL ITEMS</span>
                  <span className="text-black dark:text-white">${subtotal}</span>
                </div>
                {isMember && discount > 0 && (
                  <div className="flex justify-between text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Sparkles size={12} /> 10% MEMBER DISPATCH SAVINGS
                    </span>
                    <span>-${discount.toFixed(1)}</span>
                  </div>
                )}
                {hasMerch && (
                  <div className="flex justify-between text-xs font-mono text-[#707070] dark:text-zinc-400 font-semibold">
                    <span>ARCHIVAL BOX CARRIER</span>
                    <span className="text-black dark:text-white">${shipping}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs font-mono pt-4 border-t border-black/5 dark:border-white/5 text-[#707070] dark:text-zinc-400 font-bold">
                  <span>TOTAL TRANSACTION</span>
                  <span className="text-black dark:text-white text-sm">R{total.toFixed(1)} ZAR</span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="border border-black/5 dark:border-white/5 bg-white dark:bg-[#121212] p-4 text-[10px] text-[#707070] dark:text-zinc-400 font-mono text-center leading-relaxed rounded-sm shadow-sm">
                ROTE SSL MONOLITH ENCRYPTED CHANNEL. YOUR PRIVACY SECURING CREDENTIALS AND DETAILS ARE NEVER EXPOSED.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
