'use client';

import React from 'react';

interface LuxuryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
}

export function LuxuryButton({
  variant = 'primary',
  className = '',
  ...props
}: LuxuryButtonProps) {
  const baseStyles =
    'font-cinzel font-semibold tracking-widest rounded transition-all duration-300 ' +
    'flex items-center justify-center gap-2';

  const variants: Record<string, string> = {
    primary:
      'bg-transparent border-gold-strong text-gold-300 px-8 py-3.5 ' +
      'hover:text-gold-500 hover:border-gold-strong hover:border-gold-300 ' +
      'shadow-luxury hover:shadow-luxury-hover',
    outline:
      'bg-transparent border-gold-muted text-soft px-8 py-3.5 ' +
      'hover:border-gold-strong hover:text-gold-300',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
