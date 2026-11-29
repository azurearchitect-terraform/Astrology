'use client';

import React from 'react';
import Link from 'next/link';
import { useShop } from '../../contexts/ShopContext';
import { formatPrice } from '../../lib/currency';

interface ProductCardProps {
  product: {
    id: string;
    slug: string;
    name: string;
    category: string;
    priceInr: number;
    priceUsd: number;
    image: string;
    featured?: boolean;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, currency } = useShop();
  const [added, setAdded] = React.useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product as any, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <article className="glass-panel rounded-2xl overflow-hidden flex flex-col hairline-gold-hover group">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-900">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
        />
        {product.featured && (
          <div className="absolute top-4 left-4">
            <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-300 bg-black/60 backdrop-blur px-2 py-1 rounded border border-gold-muted/50">
              Featured
            </span>
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="inter text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
          {product.category}
        </div>
        <h3 className="cormorant text-xl font-light text-soft mb-3 tracking-tight leading-tight">
          {product.name}
        </h3>
        <div className="mt-auto pt-4 border-t border-gold-soft/50 flex items-baseline gap-2">
          <span className="cormorant text-lg font-medium text-soft">
            {formatPrice(product.priceInr, product.priceUsd, currency)}
          </span>
        </div>
      </div>
      <button
        onClick={handleAddToCart}
        className="w-full py-3 border border-gold-muted bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors"
      >
        {added ? 'Added' : 'Add to Treasury'}
      </button>
    </article>
  );
}
