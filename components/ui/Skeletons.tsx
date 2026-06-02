export function CourseCardSkeleton() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
      }}
    >
      <div className="flex flex-col gap-4">
        {/* Icon skeleton */}
        <div className="skeleton w-10 h-10 rounded-xl" />

        {/* Title skeleton */}
        <div className="space-y-2">
          <div className="skeleton h-4 w-4/5 rounded" />
          <div className="skeleton h-3 w-1/3 rounded" />
        </div>

        {/* Progress skeleton */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <div className="skeleton h-3 w-12 rounded" />
            <div className="skeleton h-3 w-8 rounded" />
          </div>
          <div className="skeleton h-1.5 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        gridColumn: 'span 2',
      }}
    >
      <div className="space-y-4">
        <div className="skeleton h-4 w-24 rounded" />
        <div className="skeleton h-10 w-3/4 rounded" />
        <div className="skeleton h-4 w-1/2 rounded" />
        <div className="skeleton h-10 w-40 rounded-xl mt-4" />
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        }}
      >
        <HeroSkeleton />
        {Array.from({ length: 4 }).map((_, i) => (
          <CourseCardSkeleton key={i} />
        ))}
      </div>
    </main>
  );
}
