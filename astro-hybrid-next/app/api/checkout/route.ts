import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2026-11-18.endive',
});

interface CheckoutItem {
  productId: string;
  quantity: number;
}

// Static product catalog — mirrors the same data as /api/products
// In production, this should be fetched from a database.
const PRODUCTS: Record<string, { name: string; priceUsd: number }> = {
  'prosperity-spell-jar': { name: 'Prosperity Spell Jar', priceUsd: 54 },
  'protection-ritual-kit': { name: 'Protection Ritual Kit', priceUsd: 82 },
  'love-attraction-mojo': { name: 'Love Attraction Mojo Hand', priceUsd: 66 },
  'navaratna-gem-set': { name: 'Navaratna Nine-Gem Set', priceUsd: 342 },
  'kundli-consultation': { name: 'Vedic Kundli Consultation (60 min)', priceUsd: 132 },
  'rudraksha-mala-5-mukhi': { name: '5-Mukhi Rudraksha Mala', priceUsd: 38 },
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const items: CheckoutItem[] = body.items || [];

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items in cart' }, { status: 400 });
    }

    // Build Stripe line items from the cart
    const lineItems = items.map((item) => {
      const product = PRODUCTS[item.productId];
      if (!product) {
        throw new Error(`Unknown product: ${item.productId}`);
      }
      return {
        price_data: {
          currency: 'usd',
          product_data: {
            name: product.name,
            description: `Consecrated item from Guhyavidya Sacred Shop`,
          },
          unit_amount: Math.round(product.priceUsd * 100),
        },
        quantity: item.quantity,
      };
    });

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/cart`,
      metadata: {
        source: 'guhyavidya-shop',
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (err: any) {
    console.error('Stripe checkout error:', err);
    return NextResponse.json(
      { error: err.message || 'Checkout session creation failed' },
      { status: 500 }
    );
  }
}
