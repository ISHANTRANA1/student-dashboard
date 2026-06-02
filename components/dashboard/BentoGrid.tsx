'use client';

import { motion } from 'framer-motion';
import type { Course } from '@/types';
import HeroTile from './HeroTile';
import CourseCard from './CourseCard';
import ActivityTile from './ActivityTile';
import StatsTile from './StatsTile';
import ErrorState from '@/components/ui/ErrorState';

interface BentoGridProps {
  courses: Course[] | null;
  error: string | null;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 280,
      damping: 24,
    },
  },
};

export default function BentoGrid({ courses, error }: BentoGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-4"
      style={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
      }}
    >
      {/* Hero tile spans 2 columns on md+ */}
      <motion.div
        variants={tileVariants}
        className="col-span-full md:col-span-2"
      >
        <HeroTile />
      </motion.div>

      {/* Stats tile */}
      <motion.div variants={tileVariants}>
        <StatsTile />
      </motion.div>

      {/* Course tiles */}
      {error ? (
        <motion.div variants={tileVariants} className="col-span-full">
          <ErrorState message={error} />
        </motion.div>
      ) : courses && courses.length > 0 ? (
        courses.map((course, idx) => (
          <motion.div key={course.id} variants={tileVariants}>
            <CourseCard course={course} index={idx} delay={idx * 0.1 + 0.3} />
          </motion.div>
        ))
      ) : (
        <motion.div
          variants={tileVariants}
          className="col-span-full flex items-center justify-center p-10 rounded-2xl"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
        >
          <p className="text-sm" style={{ color: 'var(--text-muted)', fontFamily: 'DM Mono, monospace' }}>
            No courses found. Add some in your Supabase dashboard.
          </p>
        </motion.div>
      )}

      {/* Activity tile — spans 2 cols on lg */}
      <motion.div
        variants={tileVariants}
        className="col-span-full lg:col-span-2"
      >
        <ActivityTile />
      </motion.div>
    </motion.div>
  );
}
