'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/layout/navbar';
import { useShop } from '../../contexts/ShopContext';
import { formatPrice } from '../../lib/currency';

export default function CartPageClient() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotalInr,
    cartTotalUsd,
  } = useShop();
  const [checkingOut, setCheckingOut] = useState(false);
  const [currency, setCurrency] = React.useState<'inr' | 'usd'>('inr');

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
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8]">
      <Navbar />

      <section className="px-6 sm:px-8 lg:px-12 pt-24 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 flex items-center justify-between gap-4">
            <div>
              <span className="kicker inline-block mb-3">
                Sacred Cart
              </span>
              <h1 className="cormorant text-3xl md:text-4xl font-light text-soft mb-2 tracking-tight">
                Your Cart
              </h1>
            </div>
            <Link
              href="/shop"
              className="inter text-xs font-medium text-gold-300 uppercase tracking-widest hover:text-gold-500 transition-colors"
            >
              Continue Shopping →
            </Link>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 text-slate-500">
                🛒
              </div>
              <h2 className="cormorant text-xl font-light text-soft mb-3">
                Your cart is empty
              </h2>
              <p className="inter text-sm text-slate-500 font-light">
                No consecrated items have been added yet.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded border border-gold-muted bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:bg-gold-400/10 hover:text-gold-500 transition-colors"
              >
                Browse the Sacred Store
              </Link>
            </div>
          ) : (
            <>
              {/* Currency Toggle */}
              <div className="flex gap-2 mb-8">
                <button
                  onClick={() => setCurrency('inr')}
                  className={`currency-btn rounded border border-gold-muted text-xs font-medium uppercase tracking-widest px-3 py-1.5 transition-all duration-300 ${
                    currency === 'inr'
                      ? 'border-gold-strong text-gold-300 bg-gold-300/10'
                      : 'text-slate-500 hover:text-gold-300 hover:border-gold-strong'
                  }`}
                >
                  INR
                </button>
                <button
                  onClick={() => setCurrency('usd')}
                  className={`currency-btn rounded border border-gold-muted text-xs font-medium uppercase tracking-widest px-3 py-1.5 transition-all duration-300 ${
                    currency === 'usd'
                      ? 'border-gold-strong text-gold-300 bg-gold-300/10'
                      : 'text-slate-500 hover:text-gold-300 hover:border-gold-strong'
                  }`}
                >
                  USD
                </button>
              </div>

              {/* Cart Items */}
              <div className="space-y-6 mb-16">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="glass-panel rounded-2xl overflow-hidden flex flex-col sm:flex-row items-center gap-6 p-6"
                  >
                    <div className="h-24 w-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-ink-900 relative shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover opacity-90"
                        onError={(e) => {
                          e.currentTarget.src =
                            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDhBQjE4Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJpbnRlciwgc2Fucy1zZXJpZiwgc3lzdGVtdS11aSwgLWFwcGxlLXN5c3RlbSwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzlBQTlCMCIgVGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlPC90ZXh0Pjwvc3ZnPg==';
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/shop/${item.slug}`}
                        className="cormorant text-lg font-light text-soft mb-2 tracking-tight leading-tight hover:text-gold-300 transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="inter text-xs text-slate-500 mt-1">
                        {formatPrice(item.priceInr, item.priceUsd, currency)} each
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gold-muted rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-gold-300 hover:bg-gold-300/10 transition-colors"
                        >
                          −
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-xs font-bold text-soft border-x border-gold-muted bg-surface/50">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-gold-300 hover:bg-gold-300/10 transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-gold-400 hover:text-gold-300 inter text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="cormorant text-lg font-medium text-soft">
                        {formatPrice(
                          item.priceInr * item.quantity,
                          item.priceUsd * item.quantity,
                          currency
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="glass-panel-strong rounded-2xl p-8">
                <h3 className="cormorant text-xl font-light text-soft mb-6">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="inter text-slate-500 font-light">Subtotal</span>
                    <span className="cormorant text-base font-medium text-soft">
                      {currency === 'inr' ? formatPrice(cartTotalInr, cartTotalUsd, 'inr') : formatPrice(cartTotalInr, cartTotalUsd, 'usd')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="inter text-slate-500 font-light">
                      Shipping & Handling
                    </span>
                    <span className="inter text-slate-500 font-light">
                      Calculated at checkout
                    </span>
                  </div>
                  <div className="flex justify-between text-sm border-t border-gold-muted pt-4">
                    <span className="inter text-slate-500 font-medium">
                      Estimated Total
                    </span>
                    <span className="cormorant text-lg font-medium text-soft">
                      {currency === 'inr' ? formatPrice(cartTotalInr, cartTotalUsd, 'inr') : formatPrice(cartTotalInr, cartTotalUsd, 'usd')}
                    </span>
                  </div>
                </div>

                <div className="bg-gold-300/10 border border-gold-muted/50 rounded-2xl p-4 mb-8">
                  <p className="inter text-xs text-gold-300 mb-3 font-medium uppercase tracking-wider">
                    Sacred Note
                  </p>
                  <p className="inter text-xs text-slate-500 font-light leading-relaxed">
                    All consecrated items are prepared under authentic astrological timing. Please allow
                    5–7 business days for ritual preparation and shipping. Digital consultations will be
                    scheduled via email within 48 hours of purchase.
                  </p>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="w-full py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:bg-gold-300 hover:text-ink-950 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {checkingOut ? 'Proceeding to Sacred Checkout...' : 'Proceed to Checkout'}
                </button>

                <button
                  onClick={clearCart}
                  className="mt-4 w-full py-3 rounded border border-gold-muted bg-transparent text-slate-500 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:bg-gold-300/10 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
