import './globals.css';
import { Inter, Cormorant_Garamond, Cinzel } from 'next/font/google';
import Navbar from '../components/layout/navbar';
import Footer from '../components/layout/footer';
import { ShopProvider } from '../contexts/ShopContext';
import CartDrawer from '../components/cart/cart-drawer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

const cinzel = Cinzel({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
});

export const metadata = {
  title: 'TattvaSangam | Where Ancient Wisdom Meets Cosmic Consciousness',
  description:
    'TattvaSangam: A luxury digital sanctuary and confluence of ancient spiritual traditions — Astrology, Tantra, Vastu Shastra, Tarot, Witchcraft, Hoodoo — expert consultations, interactive learning, and spiritual e-commerce.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${cormorant.variable} ${cinzel.variable}`}>
      <body className="bg-[#080B18] text-[#F1E9D8] font-sans antialiased min-h-screen flex flex-col">
        <ShopProvider>
          <Navbar />
          {children}
          <CartDrawer />
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}
