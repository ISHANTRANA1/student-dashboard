'use client';

import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message: string;
}

export default function ErrorState({ message }: ErrorStateProps) {
  return (
    <div
      className="col-span-full flex flex-col items-center justify-center gap-4 rounded-2xl p-10 text-center"
      style={{
        background: 'rgba(252,129,129,0.05)',
        border: '1px solid rgba(252,129,129,0.2)',
      }}
      role="alert"
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center"
        style={{ background: 'rgba(252,129,129,0.1)' }}
      >
        <AlertTriangle size={22} style={{ color: 'var(--accent-rose)' }} />
      </div>
      <div>
        <h3
          className="font-semibold mb-1"
          style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
        >
          Failed to load courses
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'DM Mono, monospace' }}>
          {message}
        </p>
      </div>
      <button
        onClick={() => window.location.reload()}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-colors cursor-pointer"
        style={{
          background: 'rgba(252,129,129,0.1)',
          color: 'var(--accent-rose)',
          border: '1px solid rgba(252,129,129,0.2)',
          fontFamily: 'DM Mono, monospace',
        }}
      >
        <RefreshCw size={14} />
        Retry
      </button>
    </div>
  );
}
