import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/layout/navbar';
import { formatPrice } from '../../lib/currency';

interface ConsultationService {
  id: string;
  title: string;
  priceInr: number;
  priceUsd: number;
  duration: string;
  description: string;
}

const CONSULTATION_SERVICES: ConsultationService[] = [
  {
    id: 'kundli-consultation',
    title: 'Vedic Kundli Consultation (60 min)',
    priceInr: 11000,
    priceUsd: 132,
    duration: '60 minutes',
    description: 'One-on-one Vedic astrology reading covering Janam Kundli (D1), Vimshottari Dasha, shadbala strengths, doshas, and prescribed remedies.',
  },
  {
    id: 'tarot-reading',
    title: 'Tarot Reading (45 min)',
    priceInr: 5500,
    priceUsd: 66,
    duration: '45 minutes',
    description: 'Divination and life guidance through authentic Tarot card reading — revealing hidden patterns and karmic cycles.',
  },
  {
    id: 'vastu-consultation',
    title: 'Vastu Shastra Consultation',
    priceInr: 8000,
    priceUsd: 96,
    duration: '60 minutes',
    description: 'Spatial harmony and directional alignment consultation for homes and workspaces.',
  },
  {
    id: 'tantra-guidance',
    title: 'Tantric Sadhana Guidance',
    priceInr: 15000,
    priceUsd: 180,
    duration: '90 minutes',
    description: 'Guidance on mantra initiation, deity work, chakra alignment, and non-dual Shakta sadhana protocols.',
  },
  {
    id: 'hoodoo-consultation',
    title: 'Hoodoo Rootwork Consultation',
    priceInr: 7000,
    priceUsd: 84,
    duration: '45 minutes',
    description: 'Custom mojo hand prescription, ancestor altar rectification, uncrossing, and spiritual cleansing protocols.',
  },
  {
    id: 'custom-consecration',
    title: 'Custom Consecration Commission',
    priceInr: 0,
    priceUsd: 0,
    duration: 'Varies',
    description: 'Submit your birth data or spiritual intention for a personalized consecration prescription.',
  },
];

export default function ConsultationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Parse query params from URL
  const searchParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const serviceId = searchParams.get('service') || 'kundli-consultation';
  const currency = (searchParams.get('currency') as 'inr' | 'usd') || 'inr';

  const service = CONSULTATION_SERVICES.find((s) => s.id === serviceId) || CONSULTATION_SERVICES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.target as HTMLFormElement);
    const bookingData = {
      service: service.title,
      serviceId: service.id,
      priceInr: service.priceInr,
      priceUsd: service.priceUsd,
      currency,
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      preferredDate: formData.get('preferredDate'),
      preferredTime: formData.get('preferredTime'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      if (!res.ok) throw new Error('Booking failed');
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Booking failed. Please try again.');
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
        <Navbar />

        <section className="px-6 sm:px-8 lg:px-12 py-24">
          <div className="max-w-3xl mx-auto">
            <div className="glass-panel-strong rounded-2xl p-12 text-center border-gold-muted">
              <div className="w-16 h-16 rounded-full bg-gold-400/20 flex items-center justify-center mx-auto mb-8 text-gold-300 text-4xl">
                ✓
              </div>
              <h1 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
                Consultation Booked
              </h1>
              <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
                Thank you for booking <strong>{service.title}</strong>. We will confirm your appointment
                via email within 24 hours. Your session will be conducted under authentic astrological timing.
              </p>
              <div className="glass-panel rounded-xl p-6 text-left border-gold-muted mb-8">
                <h3 className="cormorant text-lg font-light text-soft mb-4">Booking Details</h3>
                <div className="space-y-3 text-sm text-slate-500 font-light">
                  <p><strong>Service:</strong> {service.title}</p>
                  <p><strong>Price:</strong> {formatPrice(service.priceInr, service.priceUsd, currency)}</p>
                  <p><strong>Duration:</strong> {service.duration}</p>
                </div>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
              >
                Return Home
                <span className="w-3 h-3 group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Book a Consultation
            </span>
            <h1 className="cormorant text-2xl sm:text-3xl font-light text-soft tracking-tight mb-6">
              {service.title}
            </h1>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed mb-8">
              {service.description}
            </p>
            <div className="flex items-baseline justify-center gap-2">
              <span className="cormorant text-2xl font-medium text-gold-300">
                {formatPrice(service.priceInr, service.priceUsd, currency)}
              </span>
              <span className="inter text-xs text-slate-500 font-light uppercase tracking-wider">
                / {service.duration}
              </span>
            </div>
          </div>

          {error && (
            <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-light">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-8 sm:p-12 border-gold-muted space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="inter text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold-muted bg-surface/50 text-soft inter text-sm font-light placeholder-slate-600 focus:outline-none focus:border-gold-strong transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-2">
                <label className="inter text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold-muted bg-surface/50 text-soft inter text-sm font-light placeholder-slate-600 focus:outline-none focus:border-gold-strong transition-colors"
                  placeholder="name@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="inter text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold-muted bg-surface/50 text-soft inter text-sm font-light placeholder-slate-600 focus:outline-none focus:border-gold-strong transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="space-y-2">
                <label className="inter text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold-muted bg-surface/50 text-soft inter text-sm font-light placeholder-slate-600 focus:outline-none focus:border-gold-strong transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="inter text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Preferred Time
                </label>
                <input
                  type="time"
                  name="preferredTime"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold-muted bg-surface/50 text-soft inter text-sm font-light placeholder-slate-600 focus:outline-none focus:border-gold-strong transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="inter text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Your Message / Questions
                </label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gold-muted bg-surface/50 text-soft inter text-sm font-light placeholder-slate-600 focus:outline-none focus:border-gold-strong transition-colors"
                  placeholder="Tell us about your spiritual needs..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Booking...' : 'Book This Consultation'}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-gold-muted/30">
            <h3 className="cormorant text-lg font-light text-soft mb-6 tracking-tight">
              Other Consultation Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONSULTATION_SERVICES.map((svc) => (
                <Link
                  key={svc.id}
                  href={`/consultation?service=${svc.id}&currency=${currency}`}
                  className="glass-panel rounded-xl p-6 border-gold-muted hover:border-gold-strong transition-colors group"
                >
                  <div className="flex items-baseline justify-between mb-4">
                    <h4 className="cormorant text-lg font-light text-soft group-hover:text-gold-500 transition-colors">
                      {svc.title}
                    </h4>
                    {svc.priceInr > 0 && (
                      <span className="inter text-xs font-bold text-gold-300">
                        {formatPrice(svc.priceInr, svc.priceUsd, currency)}
                      </span>
                    )}
                  </div>
                  <p className="inter text-xs text-slate-500 font-light leading-relaxed mb-4">
                    {svc.description}
                  </p>
                  <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 inline-flex items-center gap-1">
                    Book Now
                    <span className="w-3 h-3 group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
