import { DashboardSkeleton } from '@/components/ui/Skeletons';

export default function Loading() {
  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-base)' }}>
      {/* Sidebar skeleton */}
      <div
        className="hidden md:block w-[220px] flex-shrink-0"
        style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border)' }}
      >
        <div className="p-4 space-y-3">
          <div className="skeleton h-8 w-32 rounded-lg" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton h-9 w-full rounded-lg" />
          ))}
        </div>
      </div>

      {/* Main skeleton */}
      <div className="flex-1">
        <div
          className="h-16 border-b"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
        />
        <DashboardSkeleton />
      </div>
    </div>
  );
}
