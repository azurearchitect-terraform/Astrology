'use client';

import React, { useState } from 'react';

export default function NewsletterSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-24 border-y border-gold-muted/30">
      <div className="max-w-3xl mx-auto px-6">
        <div className={`glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted`}>
          {!submitted ? (
            <>
              <span className="kicker mx-auto mb-6">Sanctuary Dispatch</span>
              <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
                Join the Inner Circle
              </h2>
              <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
                Receive lunar calendar reminders, new consecrated offerings, and sacred teachings
                delivered to your inbox each new moon.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="flex flex-col sm:flex-row gap-3 justify-center items-center"
              >
                <input
                  type="email"
                  placeholder="name@example.com"
                  required
                  className="flex-1 sm:w-80 px-5 py-3 rounded-xl border border-gold-muted bg-surface/50 text-soft inter text-sm font-light placeholder-slate-600 focus:outline-none focus:border-gold-strong transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
                >
                  Subscribe
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-gold-300/20 flex items-center justify-center mx-auto mb-6 text-gold-300 font-bold text-xl">
                ✓
              </div>
              <h3 className="cormorant text-xl font-light text-soft mb-3">Thank You</h3>
              <p className="inter text-sm text-slate-500 font-light">
                You are now part of the Inner Circle. Watch your inbox for the new moon dispatch.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
