import { NextResponse } from 'next/server';

const PRODUCTS = [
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

export async function GET() {
  const active = PRODUCTS.filter((p) => p.active);
  return NextResponse.json(active);
}
