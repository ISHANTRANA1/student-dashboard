'use client';

import { motion } from 'framer-motion';
import { Flame, Star } from 'lucide-react';

interface HeroTileProps {
  studentName?: string;
  streakDays?: number;
}

export default function HeroTile({ studentName = 'Alex', streakDays = 14 }: HeroTileProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <article
      className="relative overflow-hidden rounded-2xl p-6 card-glow grain"
      style={{
        background: 'linear-gradient(135deg, #0f1c2e 0%, #131b2e 50%, #0d1117 100%)',
        gridColumn: 'span 2',
      }}
    >
      {/* Ambient gradient blobs */}
      <div
        className="absolute -top-16 -right-16 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99,179,237,0.12) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
      <div
        className="absolute -bottom-20 -left-10 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(128,90,213,0.1) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full gap-8">
        <div>
          <p
            className="text-sm mb-1"
            style={{ color: 'var(--text-secondary)', fontFamily: 'DM Mono, monospace', letterSpacing: '0.08em' }}
          >
            {greeting},
          </p>
          <h1
            className="text-3xl md:text-4xl font-bold leading-tight"
            style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
          >
            {studentName}{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))' }}
            >
              Sharma
            </span>
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            You have{' '}
            <span style={{ color: 'var(--accent-cyan)' }}>3 lessons</span> scheduled today.
            Keep pushing forward.
          </p>
        </div>

        {/* Streak indicator */}
        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
            style={{
              background: 'rgba(237, 137, 54, 0.12)',
              border: '1px solid rgba(237, 137, 54, 0.25)',
            }}
          >
            <Flame size={18} style={{ color: 'var(--accent-amber)' }} />
            <span
              className="font-bold text-lg"
              style={{ fontFamily: 'Syne, sans-serif', color: 'var(--accent-amber)' }}
            >
              {streakDays}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              day streak
            </span>
          </div>

          {/* Streak dots */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 7 }).map((_, i) => {
              const active = i < (streakDays % 7 === 0 ? 7 : streakDays % 7);
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.06, type: 'spring', stiffness: 400, damping: 20 }}
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: active
                      ? 'linear-gradient(135deg, var(--accent-amber), var(--accent-rose))'
                      : 'var(--bg-elevated)',
                    border: active ? 'none' : '1px solid var(--border)',
                  }}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-1 ml-2">
            <Star size={13} style={{ color: 'var(--accent-cyan)' }} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Top 5% this week
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
