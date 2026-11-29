'use client';

import React, { useState, useEffect } from 'react';

export type StatusType = 'online' | 'busy' | 'offline';

export interface StatusPillProps {
  status: StatusType;
  label: string;
}

export default function StatusPill({ status, label }: StatusPillProps) {
  const [currentStatus, setCurrentStatus] = useState<StatusType>(status);

  useEffect(() => {
    setCurrentStatus(status);
  }, [status]);

  const colorMap: Record<StatusType, { bg: string; text: string; dot: string }> = {
    online: { bg: 'bg-emerald-50 dark:bg-emerald-950/40', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
    busy: { bg: 'bg-amber-50 dark:bg-amber-950/40', text: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
    offline: { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400', dot: 'bg-slate-400' },
  };

  const colors = colorMap[currentStatus] || colorMap.online;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text} border border-black/5`}>
      <span className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
      {label} {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
    </span>
  );
}
