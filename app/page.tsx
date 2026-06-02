import { Suspense } from 'react';
import Sidebar from '@/components/sidebar/Sidebar';
import CoursesSection from '@/components/dashboard/CoursesSection';
import { DashboardSkeleton } from '@/components/ui/Skeletons';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-base)' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <main
        className="flex-1 overflow-y-auto pb-20 md:pb-0"
        style={{ minHeight: '100vh' }}
      >
        {/* Top header bar */}
        <header
          className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 py-4"
          style={{
            background: 'rgba(8, 12, 18, 0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div>
            <p
              className="text-xs"
              style={{
                color: 'var(--text-muted)',
                fontFamily: 'DM Mono, monospace',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Dashboard
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="text-xs px-3 py-1.5 rounded-lg"
              style={{
                background: 'rgba(99,179,237,0.08)',
                border: '1px solid rgba(99,179,237,0.15)',
                color: 'var(--accent-cyan)',
                fontFamily: 'DM Mono, monospace',
              }}
            >
              Spring 2025
            </div>

            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))',
                fontFamily: 'Syne, sans-serif',
                color: 'white',
              }}
            >
              AS
            </div>
          </div>
        </header>

        {/* Bento grid with Suspense boundary */}
        <section className="p-4 md:p-6">
          <Suspense fallback={<DashboardSkeleton />}>
            <CoursesSection />
          </Suspense>
        </section>
      </main>
    </div>
  );
}
