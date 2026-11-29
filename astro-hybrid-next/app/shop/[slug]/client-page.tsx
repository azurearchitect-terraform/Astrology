'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '../../../components/layout/navbar';
import { useShop } from '../../../contexts/ShopContext';
import { formatPrice } from '../../../lib/currency';

type ShopProductCategory = 'spell' | 'ritual' | 'item' | 'consultation';

interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  priceInr: number;
  priceUsd: number;
  image: string;
  category: ShopProductCategory;
  featured: boolean;
  active: boolean;
}

export default function ProductDetailClient({
  params,
}: {
  params: { slug: string };
}) {
  const { findProduct, addToCart, cartItemCount } = useShop();
  const [product, setProduct] = useState<ShopProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);
  const [currency, setCurrency] = React.useState<'inr' | 'usd'>('inr');

  useEffect(() => {
    const prod = findProduct(params.slug);
    if (prod) {
      setProduct(prod);
    }
    setLoading(false);
  }, [findProduct, params.slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  if (loading || !product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8]">
        <Navbar />
        <section className="px-6 sm:px-8 lg:px-12 pt-32 pb-24">
          <div className="max-w-4xl mx-auto text-center">
            <p className="inter text-sm text-slate-500 font-light">Loading item...</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8]">
      <Navbar />

      <section className="px-6 sm:px-8 lg:px-12 pt-24 pb-32">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-10 flex items-center gap-2 text-[10px] text-slate-500 font-inter font-medium uppercase tracking-widest">
            <Link href="/" className="hover:text-gold-300 transition-colors">
              Home
            </Link>
            <span className="text-gold-400/50">/</span>
            <Link href="/shop" className="hover:text-gold-300 transition-colors">
              Sacred Store
            </Link>
            <span className="text-gold-400/50">/</span>
            <span className="text-soft">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="relative group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-ink-900 border border-gold-muted relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src =
                      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjgwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDhBQjE4Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJpbnRlciwgc2Fucy1zZXJpZiwgc3lzdGVtdS11aSwgLWFwcGxlLXN5c3RlbSwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzlBQTlCMCIgVGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlByb2R1Y3QgSW1hZ2U8L3RleHQ+PC9zdmc+';
                  }}
                />
                {product.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-300 bg-black/60 backdrop-blur px-2 py-1 rounded border border-gold-muted/50">
                      Featured
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-300 bg-black/60 backdrop-blur px-3 py-1 rounded border border-gold-muted/50">
                  {product.category.toUpperCase()}
                </span>
                {product.featured && (
                  <span className="inter text-[10px] font-bold uppercase tracking-wider text-purple-400 bg-purple-400/10 backdrop-blur px-3 py-1 rounded border border-purple-400/30">
                    Featured
                  </span>
                )}
              </div>

              <h1 className="cormorant text-3xl md:text-4xl font-light text-soft leading-tight tracking-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="cormorant text-2xl font-medium text-soft">
                  {formatPrice(product.priceInr, product.priceUsd, currency)}
                </span>
              </div>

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

              <p className="inter text-sm text-slate-400 font-light leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Full Description */}
              <div className="mt-8 pt-8 border-t border-gold-muted/50">
                <h3 className="cormorant text-lg font-light text-soft mb-4 tracking-tight">
                  Description & Consecration Notes
                </h3>
                <p className="inter text-sm text-slate-400 font-light leading-relaxed max-w-2xl">
                  {product.description}
                </p>
              </div>

              {/* Quantity selector + Add to cart */}
              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <label className="inter text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Quantity
                  </label>
                  <div className="flex items-center border border-gold-muted rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-gold-300 hover:bg-gold-300/10 transition-colors"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-12 h-10 text-center text-soft bg-transparent border-x border-gold-muted focus:outline-none inter text-sm font-medium"
                      min="1"
                    />
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-gold-300 hover:bg-gold-300/10 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 sm:w-auto py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:bg-gold-300 hover:text-ink-950 transition-colors shadow-luxury hover:shadow-luxury-hover"
                >
                  {addedToast ? (
                    <>
                      <span className="w-4 h-4 flex items-center justify-center text-ink-950">✓</span>
                      <span className="ml-2">Added to Cart ({cartItemCount})</span>
                    </>
                  ) : (
                    <>
                      <span className="mr-2">Add to Treasury</span>
                      <span className="text-sm">({quantity})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
