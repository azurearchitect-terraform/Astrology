'use client';

import React from 'react';
import ProductCard from '../shop/product-card';

export default function FeaturedProductsSection({ products }: { products: any[] }) {
  return (
    <section className="py-24 border-y border-gold-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="kicker">Featured</span>
          <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
            Featured Offerings
          </h2>
          <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
            Consecrated under authentic astrological timing — our most requested treasury items.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
