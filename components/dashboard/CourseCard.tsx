'use client';

import { motion } from 'framer-motion';
import type { Course } from '@/types';
import DynamicIcon from '@/components/ui/DynamicIcon';
import ProgressBar from '@/components/ui/ProgressBar';

const cardGradients = [
  'linear-gradient(135deg, rgba(99,179,237,0.07) 0%, rgba(128,90,213,0.04) 100%)',
  'linear-gradient(135deg, rgba(72,187,120,0.07) 0%, rgba(99,179,237,0.04) 100%)',
  'linear-gradient(135deg, rgba(128,90,213,0.07) 0%, rgba(252,129,129,0.04) 100%)',
  'linear-gradient(135deg, rgba(237,137,54,0.07) 0%, rgba(252,129,129,0.04) 100%)',
];

const iconColors = [
  'var(--accent-cyan)',
  'var(--accent-emerald)',
  'var(--accent-violet)',
  'var(--accent-amber)',
];

const progressColors = [
  'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))',
  'linear-gradient(90deg, var(--accent-emerald), var(--accent-cyan))',
  'linear-gradient(90deg, var(--accent-violet), var(--accent-cyan))',
  'linear-gradient(90deg, var(--accent-amber), var(--accent-rose))',
];

interface CourseCardProps {
  course: Course;
  index: number;
  delay?: number;
}

export default function CourseCard({ course, index, delay = 0 }: CourseCardProps) {
  const gradientIndex = index % cardGradients.length;
  const iconColor = iconColors[gradientIndex];
  const progressColor = progressColors[gradientIndex];

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      className="relative overflow-hidden rounded-2xl p-5 card-glow grain cursor-pointer"
      style={{
        background: `${cardGradients[gradientIndex]}, var(--bg-card)`,
      }}
    >
      {/* Grain texture layer */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          zIndex: 0,
        }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: `color-mix(in srgb, ${iconColor} 12%, transparent)`,
            border: `1px solid color-mix(in srgb, ${iconColor} 25%, transparent)`,
          }}
        >
          <DynamicIcon name={course.icon_name} size={18} style={{ color: iconColor }} />
        </div>

        {/* Title */}
        <div>
          <h3
            className="font-semibold text-sm leading-snug mb-1"
            style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
          >
            {course.title}
          </h3>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {course.progress < 30
              ? 'Just started'
              : course.progress < 70
              ? 'In progress'
              : 'Almost done'}
          </p>
        </div>

        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'DM Mono, monospace' }}>
              Progress
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: iconColor, fontFamily: 'DM Mono, monospace' }}
            >
              {course.progress}%
            </span>
          </div>
          <ProgressBar value={course.progress} color={progressColor} height={5} delay={delay} />
        </div>
      </div>
    </motion.article>
  );
}
