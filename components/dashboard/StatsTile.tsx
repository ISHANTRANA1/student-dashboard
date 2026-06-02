'use client';

import { motion } from 'framer-motion';
import { Clock, Target, TrendingUp } from 'lucide-react';

const stats = [
  { icon: <Clock size={15} />, label: 'Hours this week', value: '12.4', color: 'var(--accent-cyan)' },
  { icon: <Target size={15} />, label: 'Goals met', value: '8/10', color: 'var(--accent-emerald)' },
  { icon: <TrendingUp size={15} />, label: 'XP earned', value: '2,450', color: 'var(--accent-violet)' },
];

export default function StatsTile() {
  return (
    <article
      className="relative overflow-hidden rounded-2xl p-5 card-glow grain"
      style={{ background: 'var(--bg-card)' }}
    >
      <div className="relative z-10 flex flex-col gap-4 h-full">
        <h2
          className="text-sm font-semibold"
          style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
        >
          This Week
        </h2>

        <ul className="flex flex-col gap-3 flex-1" role="list">
          {stats.map((stat, i) => (
            <motion.li
              key={stat.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 + 0.3, type: 'spring', stiffness: 300, damping: 25 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: `color-mix(in srgb, ${stat.color} 12%, transparent)` }}
                >
                  <span style={{ color: stat.color }}>{stat.icon}</span>
                </div>
                <span className="text-xs" style={{ color: 'var(--text-secondary)', fontFamily: 'DM Mono, monospace' }}>
                  {stat.label}
                </span>
              </div>
              <span
                className="text-sm font-bold"
                style={{ color: stat.color, fontFamily: 'Syne, sans-serif' }}
              >
                {stat.value}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </article>
  );
}
