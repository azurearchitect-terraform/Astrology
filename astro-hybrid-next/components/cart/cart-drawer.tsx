'use client';

import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useShop } from '../../contexts/ShopContext';
import { formatPrice } from '../../lib/currency';
import Link from 'next/link';

export default function CartDrawer() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotalInr,
    cartTotalUsd,
    setIsCartOpen,
    isCartOpen,
  } = useShop();
  const [checkingOut, setCheckingOut] = useState(false);
  const [currency, setCurrency] = useState<'inr' | 'usd'>('inr');

  if (!isCartOpen) return null;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setCheckingOut(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        }),
      });
      if (!res.ok) throw new Error('Checkout failed');
      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      }
    } catch (err) {
      console.error(err);
      setCheckingOut(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center"
        onClick={() => setIsCartOpen(false)}
      />
      <div
        className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-ink-900 border-l border-gold-muted shadow-2xl transform transition-transform duration-300 translate-x-full flex flex-col"
        style={{ transform: 'translateX(0)' }}
      >
        {/* Drawer header */}
        <div className="px-6 py-4 border-b border-gold-muted flex items-center justify-between">
          <h2 className="cormorant text-xl font-light text-soft">Sacred Cart</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-slate-400 hover:text-gold-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart content */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-slate-500 text-4xl mb-4 block">🛒</span>
              <p className="inter text-sm text-slate-500 font-light">Your cart is empty.</p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-xl border border-gold-muted bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors"
              >
                Browse Store
              </Link>
            </div>
          ) : (
            <>
              {/* Currency toggle */}
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setCurrency('inr')}
                  className={`currency-btn rounded border border-gold-muted text-xs font-medium uppercase tracking-widest px-3 py-1.5 transition-all duration-300 ${
                    currency === 'inr' ? 'border-gold-strong text-gold-300 bg-gold-300/10' : 'text-slate-500 hover:text-gold-300 hover:border-gold-strong'
                  }`}
                >
                  INR
                </button>
                <button
                  onClick={() => setCurrency('usd')}
                  className={`currency-btn rounded border border-gold-muted text-xs font-medium uppercase tracking-widest px-3 py-1.5 transition-all duration-300 ${
                    currency === 'usd' ? 'border-gold-strong text-gold-300 bg-gold-300/10' : 'text-slate-500 hover:text-gold-300 hover:border-gold-strong'
                  }`}
                >
                  USD
                </button>
              </div>

              <div className="space-y-5">
                {cart.map((item) => (
                  <div key={item.productId} className="flex gap-4 items-start">
                    <div className="h-16 w-16 rounded-xl overflow-hidden bg-ink-900 border border-gold-muted shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover opacity-90"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/shop/${item.slug}`}
                        className="cormorant text-sm font-light text-soft mb-1 block leading-tight hover:text-gold-300 transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="inter text-[10px] text-slate-500 font-light">
                        {formatPrice(item.priceInr, item.priceUsd, currency)} each
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-6 h-6 rounded border border-gold-muted flex items-center justify-center text-[10px] text-slate-400 hover:text-gold-300 hover:text-gold-500 transition-colors"
                        >
                          −
                        </button>
                        <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold text-soft border-x border-gold-muted bg-surface/50">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-6 h-6 rounded border border-gold-muted flex items-center justify-center text-[10px] text-slate-400 hover:text-gold-300 hover:text-gold-500 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="cormorant text-sm font-medium text-soft">
                        {formatPrice(
                          item.priceInr * item.quantity,
                          item.priceUsd * item.quantity,
                          currency
                        )}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="mt-1 text-[10px] text-red-400 hover:text-red-300 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Order summary + checkout */}
        <div className="p-6 border-t border-gold-muted">
          {cart.length > 0 && (
            <>
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="inter text-slate-500 font-light">Subtotal</span>
                  <span className={`cormorant text-base font-medium text-soft ${
                    currency === 'inr' ? '' : ''
                  }`}>
                    {currency === 'inr'
                      ? formatPrice(cartTotalInr, cartTotalUsd, 'inr')
                      : formatPrice(cartTotalInr, cartTotalUsd, 'usd')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {checkingOut ? 'Proceeding...' : 'Proceed to Checkout'}
              </button>

              <button
                onClick={clearCart}
                className="mt-3 w-full py-2.5 rounded-xl border border-gold-muted bg-transparent text-slate-500 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:text-gold-500 transition-colors"
              >
                Clear Cart
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
