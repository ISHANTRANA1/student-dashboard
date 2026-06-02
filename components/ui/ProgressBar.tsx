'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
  height?: number;
  delay?: number;
}

export default function ProgressBar({
  value,
  color = 'linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))',
  height = 4,
  delay = 0,
}: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setAnimated(true), delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, delay]);

  return (
    <div
      ref={ref}
      className="w-full rounded-full overflow-hidden"
      style={{
        height,
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
      }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: '0%' }}
        animate={{ width: animated ? `${value}%` : '0%' }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
      />
    </div>
  );
}
