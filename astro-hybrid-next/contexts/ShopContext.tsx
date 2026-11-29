'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { Currency } from '../lib/currency';

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  priceInr: number;
  priceUsd: number;
  image: string;
  category: 'spell' | 'ritual' | 'item' | 'consultation';
  featured: boolean;
  active: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  priceInr: number;
  priceUsd: number;
  image: string;
  quantity: number;
}

interface ShopContextType {
  products: ShopProduct[];
  cart: CartItem[];
  addToCart: (product: ShopProduct, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotalInr: number;
  cartTotalUsd: number;
  cartItemCount: number;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  findProduct: (slug: string) => ShopProduct | undefined;
}

const SHOP_CONTEXT = createContext<ShopContextType | undefined>(undefined);

const MOCK_PRODUCTS: ShopProduct[] = [
  {
    id: 'prosperity-spell-jar',
    slug: 'prosperity-spell-jar',
    name: 'Prosperity Spell Jar',
    shortDescription:
      'A consecrated glass vessel filled with cinnamon, citrine chips, bay leaf, and gold-dusted rice to attract wealth and abundance.',
    description:
      'Hand-layered prosperity spell jar consecrated under a waxing moon. Contains cinnamon for swift abundance, citrine for merchant energy, bay leaf for wish manifestation, and rice dusted with 24k gold leaf. Seal it on your altar or keep it in your cash drawer to draw financial opportunities.',
    priceInr: 4500,
    priceUsd: 54,
    image: '/images/products/prosperity-jar.jpg',
    category: 'spell',
    featured: true,
    active: true,
  },
  {
    id: 'protection-ritual-kit',
    slug: 'protection-ritual-kit',
    name: 'Protection Ritual Kit',
    shortDescription:
      'Black salt, obsidian shard, rue bundle, and consecrated candle for home and aura protection.',
    description:
      'Complete protection ritual kit for clearing negative energy and creating a sacred boundary around your space. Includes ceremonial black salt, raw obsidian shard, dried rue bundle, and a black beeswax candle dressed with protective oils. Step-by-step instruction card included.',
    priceInr: 6800,
    priceUsd: 82,
    image: '/images/products/protection-kit.jpg',
    category: 'ritual',
    featured: true,
    active: true,
  },
  {
    id: 'love-attraction-mojo',
    slug: 'love-attraction-mojo',
    name: 'Love Attraction Mojo Hand',
    shortDescription:
      'Consecrated mojo hand with rose quartz, damiana, lodestone, and personal petition paper.',
    description:
      'Traditional Hoodoo mojo hand dressed for romantic attraction and heart opening. Contains rose quartz for unconditional love, damiana for passion, lodestone to draw your beloved, and a personal petition paper written under your name. Sewn in red flannel and anointed with love-drawing oil.',
    priceInr: 5500,
    priceUsd: 66,
    image: '/images/products/love-mojo.jpg',
    category: 'spell',
    featured: false,
    active: true,
  },
  {
    id: 'navaratna-gem-set',
    slug: 'navaratna-gem-set',
    name: 'Navaratna Nine-Gem Set',
    shortDescription:
      'Nine certified untreated planetary gemstones mounted for astrological talisman work.',
    description:
      'The complete Navaratna — nine gemstones corresponding to the nine Grahas (Sun through Ketu). Each stone is certified untreated and mounted in its planetary metal. Ideal for Vedic astrological remediation and planetary strength building. Includes origin certificates and wearing instructions.',
    priceInr: 28500,
    priceUsd: 342,
    image: '/images/products/navaratna.jpg',
    category: 'item',
    featured: false,
    active: true,
  },
  {
    id: 'kundli-consultation',
    slug: 'kundli-consultation',
    name: 'Vedic Kundli Consultation (60 min)',
    shortDescription:
      'One-on-one Vedic astrology reading with birth chart analysis, dasha timing, and remedies.',
    description:
      'Sixty-minute live consultation covering your Janam Kundli (D1), current Vimshottari Dasha, shadbala strengths, doshas, and prescribed remedies. Delivered via video call with a recording sent afterward. Birth date, time, and place required at booking.',
    priceInr: 11000,
    priceUsd: 132,
    image: '/images/products/consultation.jpg',
    category: 'consultation',
    featured: false,
    active: true,
  },
  {
    id: 'rudraksha-mala-5-mukhi',
    slug: 'rudraksha-mala-5-mukhi',
    name: '5-Mukhi Rudraksha Mala',
    shortDescription:
      'Authentic Nepalese 5-faced rudraksha mala for Jupiter blessings and spiritual protection.',
    description:
      'Genuine 5-mukhi rudraksha beads from Nepal, strung on cotton thread with a guru bead. Corresponds to Jupiter (Guru) and is traditionally worn for wisdom, protection, and spiritual growth. Each mala is consecrated with Guru mantra before shipping.',
    priceInr: 3200,
    priceUsd: 38,
    image: '/images/products/rudraksha.jpg',
    category: 'item',
    featured: false,
    active: true,
  },
];

const CART_STORAGE_KEY = 'guhyavidya_cart';

const loadCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
};

const saveCart = (cart: CartItem[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const [products] = useState<ShopProduct[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<Currency>('inr');
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    setCart(loadCart());
  }, []);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const addToCart = useCallback(
    (product: ShopProduct, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            priceInr: product.priceInr,
            priceUsd: product.priceUsd,
            image: product.image,
            quantity,
          },
        ];
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotalInr = cart.reduce((sum, item) => sum + item.priceInr * item.quantity, 0);
  const cartTotalUsd = cart.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const findProduct = useCallback((slug: string) => {
    return products.find((p) => p.slug === slug);
  }, [products]);

  const value: ShopContextType = {
    products,
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotalInr,
    cartTotalUsd,
    cartItemCount,
    currency,
    setCurrency,
    isCartOpen,
    setIsCartOpen,
    findProduct,
  };

  return <SHOP_CONTEXT.Provider value={value}>{children}</SHOP_CONTEXT.Provider>;
}

export function useShop() {
  const ctx = useContext(SHOP_CONTEXT);
  if (!ctx) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return ctx;
}
