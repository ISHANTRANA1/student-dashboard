'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

function generateActivityData(weeks: number) {
  const days = weeks * 7;
  return Array.from({ length: days }, (_, i) => {
    const rand = Math.random();
    return {
      index: i,
      count: rand > 0.4 ? Math.floor(rand * 5) : 0,
    };
  });
}

const activityData = generateActivityData(12);

const intensityColors = [
  'rgba(99,179,237,0.05)',
  'rgba(99,179,237,0.2)',
  'rgba(99,179,237,0.45)',
  'rgba(99,179,237,0.7)',
  'rgba(99,179,237,0.95)',
];

export default function ActivityTile() {
  const totalSessions = activityData.filter((d) => d.count > 0).length;

  return (
    <article
      className="relative overflow-hidden rounded-2xl p-5 card-glow grain"
      style={{ background: 'var(--bg-card)' }}
    >
      <div className="relative z-10 flex flex-col h-full gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={15} style={{ color: 'var(--accent-cyan)' }} />
            <h2
              className="text-sm font-semibold"
              style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
            >
              Learning Activity
            </h2>
          </div>
          <span
            className="text-xs px-2 py-1 rounded-md"
            style={{
              background: 'rgba(99,179,237,0.08)',
              color: 'var(--accent-cyan)',
              fontFamily: 'DM Mono, monospace',
            }}
          >
            {totalSessions} sessions
          </span>
        </div>

        {/* Heatmap */}
        <div className="flex gap-1 flex-1 items-end overflow-hidden">
          {Array.from({ length: 12 }).map((_, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1 flex-1">
              {Array.from({ length: 7 }).map((_, dayIdx) => {
                const cellData = activityData[weekIdx * 7 + dayIdx];
                const colorIdx = cellData ? Math.min(cellData.count, 4) : 0;
                return (
                  <motion.div
                    key={dayIdx}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: (weekIdx * 7 + dayIdx) * 0.003,
                      type: 'spring',
                      stiffness: 300,
                      damping: 20,
                    }}
                    className="activity-cell w-full"
                    style={{
                      aspectRatio: '1',
                      background: cellData?.count ? intensityColors[colorIdx] : intensityColors[0],
                      border: '1px solid rgba(99,179,237,0.05)',
                      borderRadius: '2px',
                    }}
                    title={`${cellData?.count ?? 0} sessions`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'DM Mono, monospace' }}>
            Less
          </span>
          <div className="flex items-center gap-1">
            {intensityColors.map((color, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-sm"
                style={{ background: color, border: '1px solid rgba(99,179,237,0.1)' }}
              />
            ))}
          </div>
          <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'DM Mono, monospace' }}>
            More
          </span>
        </div>
      </div>
    </article>
  );
}
