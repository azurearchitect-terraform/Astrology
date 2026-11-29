'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export interface InquiryFormProps {
  pillar: 'astrology' | 'tantra' | 'demonology' | 'hoodoo' | 'spiritual-items' | 'free-meditations';
  title: string;
  subtitle: string;
  topicOptions: { label: string; value: string }[];
  themeConfig: {
    formBg: string;
    formBorder: string;
    accentBtnBg: string;
    accentBtnHover: string;
    accentBtnText: string;
    focusRing: string;
  };
}

export default function InquiryForm({
  pillar,
  title,
  subtitle,
  topicOptions,
  themeConfig,
}: InquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: topicOptions[0]?.value || '',
    timeframe: 'standard',
    intention: '',
    honeypot: '', // spam shield
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please provide your name or spiritual title (min 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address for transmission.';
    }
    if (!formData.topic) {
      errs.topic = 'Please select a focal topic for the consultation.';
    }
    if (!formData.intention.trim() || formData.intention.trim().length < 10) {
      errs.intention = 'Please articulate your question or petition (min 10 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) {
      // Bot detected; silent noop
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    // Simulate consultation intake submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      topic: topicOptions[0]?.value || '',
      timeframe: 'standard',
      intention: '',
      honeypot: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="inquiry" className="scroll-mt-20 max-w-3xl mx-auto w-full">
      <div
        className={`rounded-2xl border p-6 sm:p-10 backdrop-blur-sm transition-all ${themeConfig.formBg} ${themeConfig.formBorder} shadow-sm`}
      >
        {isSubmitted ? (
          <div className="text-center py-8 space-y-4" role="status" aria-live="polite">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-600/40 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
              Inquiry Inscribed & Received
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-stone-300 max-w-md mx-auto leading-relaxed">
              Your petition regarding <span className="font-semibold text-slate-900 dark:text-stone-100">{formData.topic}</span> has been logged into the lineage record. A curated response will arrive at <span className="font-mono font-medium">{formData.email}</span> within the appropriate planetary or astronomical window.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold bg-slate-200 dark:bg-stone-800 text-slate-800 dark:text-stone-200 hover:bg-slate-300 dark:hover:bg-stone-700 transition-colors"
              >
                Inscribe Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-stone-400">
                  Direct Lineage Transmission
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100">
                {title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-stone-400 leading-relaxed">
                {subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="hp_field">Do not fill this field</label>
                <input
                  id="hp_field"
                  type="text"
                  tabIndex={-1}
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  autoComplete="off"
                />
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor={`inquiry-name-${pillar}`}
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-stone-300 mb-1.5"
                  >
                    Name or Practitioner Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={`inquiry-name-${pillar}`}
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? `err-name-${pillar}` : undefined}
                    placeholder="e.g. Master Adept or Birth Name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white/90 dark:bg-stone-900/90 text-slate-900 dark:text-stone-100 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-red-400 focus:ring-red-400'
                        : `border-slate-300 dark:border-stone-700 ${themeConfig.focusRing}`
                    }`}
                  />
                  {errors.name && (
                    <p id={`err-name-${pillar}`} className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`inquiry-email-${pillar}`}
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-stone-300 mb-1.5"
                  >
                    Transmission Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={`inquiry-email-${pillar}`}
                    type="email"
                    required
                    aria-required="true"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? `err-email-${pillar}` : undefined}
                    placeholder="practitioner@sanctuary.org"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white/90 dark:bg-stone-900/90 text-slate-900 dark:text-stone-100 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-400'
                        : `border-slate-300 dark:border-stone-700 ${themeConfig.focusRing}`
                    }`}
                  />
                  {errors.email && (
                    <p id={`err-email-${pillar}`} className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Topic & Timeframe Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor={`inquiry-topic-${pillar}`}
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-stone-300 mb-1.5"
                  >
                    Focal Topic of Transmission <span className="text-red-500">*</span>
                  </label>
                  <select
                    id={`inquiry-topic-${pillar}`}
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white/90 dark:bg-stone-900/90 text-slate-900 dark:text-stone-100 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 border-slate-300 dark:border-stone-700 ${themeConfig.focusRing}`}
                  >
                    {topicOptions.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-white dark:bg-stone-900">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`inquiry-timeframe-${pillar}`}
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-stone-300 mb-1.5"
                  >
                    Temporal Urgency / Alignment
                  </label>
                  <select
                    id={`inquiry-timeframe-${pillar}`}
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white/90 dark:bg-stone-900/90 text-slate-900 dark:text-stone-100 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 border-slate-300 dark:border-stone-700 ${themeConfig.focusRing}`}
                  >
                    <option value="standard" className="bg-white dark:bg-stone-900">Within 3 Lunations (Standard)</option>
                    <option value="immediate" className="bg-white dark:bg-stone-900">Next Astronomical Transit / Auspicious Day</option>
                    <option value="solstice" className="bg-white dark:bg-stone-900">Equinox / Solstice Milestone Alignment</option>
                    <option value="contemplative" className="bg-white dark:bg-stone-900">No Temporal Limit (Archival & Research)</option>
                  </select>
                </div>
              </div>

              {/* Message / Petition Textarea */}
              <div>
                <label
                  htmlFor={`inquiry-message-${pillar}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-stone-300 mb-1.5"
                >
                  Specific Question, Case Context or Petition <span className="text-red-500">*</span>
                </label>
                <textarea
                  id={`inquiry-message-${pillar}`}
                  rows={4}
                  required
                  aria-required="true"
                  aria-invalid={errors.intention ? 'true' : 'false'}
                  aria-describedby={errors.intention ? `err-intention-${pillar}` : undefined}
                  placeholder="Articulate the exact parameters of your natal blueprint, lineage question, or consultation objective..."
                  value={formData.intention}
                  onChange={(e) => {
                    setFormData({ ...formData, intention: e.target.value });
                    if (errors.intention) setErrors({ ...errors, intention: '' });
                  }}
                  className={`w-full px-4 py-3 rounded-xl border bg-white/90 dark:bg-stone-900/90 text-slate-900 dark:text-stone-100 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 ${
                    errors.intention
                      ? 'border-red-400 focus:ring-red-400'
                      : `border-slate-300 dark:border-stone-700 ${themeConfig.focusRing}`
                  }`}
                />
                {errors.intention && (
                  <p id={`err-intention-${pillar}`} className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.intention}</span>
                  </p>
                )}
              </div>

              {/* Submission Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${themeConfig.accentBtnBg} ${themeConfig.accentBtnHover} ${themeConfig.accentBtnText}`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Petition...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Sacred Consultation Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
