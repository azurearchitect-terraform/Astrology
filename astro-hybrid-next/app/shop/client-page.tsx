'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import ProductCard from '../../components/shop/product-card';
import { useShop } from '../../contexts/ShopContext';
import { formatPrice } from '../../lib/currency';

interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  priceInr: number;
  priceUsd: number;
  image: string;
  category: string;
  featured: boolean;
  active: boolean;
}

export default function ShopPageClient() {
  const { products: contextProducts, addToCart } = useShop();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currency, setCurrency] = React.useState<'inr' | 'usd'>('inr');
  const [addedToast, setAddedToast] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart(product as any, 1);
    setAddedToast(product.name);
    setTimeout(() => setAddedToast(null), 2000);
  };

  const featured = products.filter((p) => p.featured);
  const regular = products.filter((p) => !p.featured);

  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8]">
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-gold-muted">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded border border-gold-muted flex items-center justify-center group-hover:border-gold-soft transition-colors">
              <span className="text-gold-300 text-[10px] font-bold brand-wordmark tracking-widest">
                TS
              </span>
            </div>
            <div className="leading-tight">
              <div className="brand-wordmark text-xl font-bold text-soft tracking-widest">
                Tattva<span className="text-gold-300">Sangam</span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-slate-500 font-inter font-medium mt-1">
                Luxury Spiritual Ecosystem
              </div>
            </div>
          </Link>
        </div>
      </header>

      {addedToast && (
        <div className="fixed bottom-6 right-6 z-50 glass-panel-strong rounded-2xl border border-gold-muted p-4 shadow-luxury">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold-300/20 flex items-center justify-center text-gold-300 font-bold">
              ✓
            </div>
            <div>
              <p className="inter text-sm font-medium text-soft">{addedToast}</p>
              <p className="text-[10px] text-slate-500 font-light">Added to cart</p>
            </div>
          </div>
        </div>
      )}

      <section className="pt-24 px-6 sm:px-8 lg:px-12 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="kicker inline-block mb-3">
              Sacred Treasury • E-Commerce
            </span>
            <h1 className="cormorant text-4xl md:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-[1.12]">
              The Sacred Store
            </h1>
            <p className="mt-4 inter text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
              Consecrated spells, ritual kits, planetary talismans, and spiritual consultations —<br />
              each item prepared under authentic astrological timing and lineage protocol.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-24 text-slate-500 inter font-light">Loading treasury...</div>
          ) : (
            <>
              {featured.length > 0 && (
                <section className="mb-20">
                  <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-8 tracking-tight">
                    Featured Offerings
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {featured.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </section>
              )}

              <section>
                <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-8 tracking-tight">
                  All Sacred Items
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {regular.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
