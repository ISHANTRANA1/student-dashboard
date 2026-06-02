# NeuralPath — Student Dashboard

A futuristic, animated learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS v4 + custom CSS variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

---

## Architecture Decisions

### Server / Client Component Split

The data fetching layer is cleanly separated:

- `app/page.tsx` — Server Component (layout shell, no data fetching)
- `components/dashboard/CoursesSection.tsx` — **Async Server Component** that calls Supabase directly on the server. No API routes needed, no client-side waterfall.
- `components/dashboard/BentoGrid.tsx` — `'use client'` — receives data as props, runs Framer Motion animations
- `components/sidebar/Sidebar.tsx` — `'use client'` — handles collapse state and `layoutId` nav animations
- `components/dashboard/CourseCard.tsx` — `'use client'` — runs `useInView` for scroll-triggered progress bar animation

This pattern keeps sensitive Supabase calls server-side while delegating all interactive/animation logic to the client boundary.

### Supabase Integration

Uses `@supabase/supabase-js` directly in Server Components via `createServerClient()` in `lib/supabase.ts`. The `persistSession: false` option ensures the server client never tries to use browser storage.

### Loading States

`<Suspense>` wraps `<CoursesSection>` in `page.tsx`. While the async server component awaits the Supabase query, Next.js renders the skeleton fallback (`DashboardSkeleton`). A route-level `loading.tsx` handles the initial navigation loading state.

### Animations (Framer Motion)

- **Staggered entrance**: `containerVariants` with `staggerChildren: 0.08` on the Bento grid
- **Spring physics**: All hover and entrance animations use `type: 'spring'` with explicit `stiffness` and `damping`
- **`layoutId`**: Used in Sidebar for the active nav highlight — snaps smoothly between items
- **No layout shifts**: All animations use only `transform` (scale, translateY) and `opacity`
- **Progress bars**: Animate from 0 → value using `useInView` to trigger on scroll

### Responsive Design

- **Desktop (>1024px)**: Full sidebar + multi-column Bento grid
- **Tablet (768–1024px)**: Sidebar collapses to icon-only mode via animated width
- **Mobile (<768px)**: Bottom tab bar replaces sidebar; grid stacks to single column

---

## Supabase Setup

### 1. Create the `courses` table

```sql
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'BookOpen',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (public read for demo)
alter table public.courses enable row level security;
create policy "Public read access" on public.courses for select using (true);
```

### 2. Seed data

```sql
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('PostgreSQL Fundamentals', 42, 'Database'),
  ('System Design Mastery', 91, 'Cpu'),
  ('TypeScript Deep Dive', 28, 'Braces');
```

### 3. Environment variables

Copy `.env.example` to `.env.local` and fill in your Supabase project URL and anon key.

---

## Local Development

```bash
npm install
cp .env.example .env.local
# fill in your Supabase credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo in Vercel
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel's Environment Variables
4. Deploy

---

## Challenges & Solutions

- **Framer Motion + Server Components**: Framer Motion requires the browser DOM, so any component using it must be `'use client'`. Solved by keeping all async data fetching in server components and passing data as props to client animation components.
- **Progress bar scroll trigger**: Used `useInView` from Framer Motion with `once: true` to trigger the 0→value animation only when the card enters the viewport.
- **Icon name as string from DB**: Built a `DynamicIcon` component with an explicit `iconMap` record — safer than dynamic `require()` and fully type-safe.
