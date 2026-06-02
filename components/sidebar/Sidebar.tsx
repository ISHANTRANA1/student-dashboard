'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, href: '#' },
  { id: 'courses', label: 'Courses', icon: <BookOpen size={18} />, href: '#' },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} />, href: '#' },
  { id: 'achievements', label: 'Achievements', icon: <Trophy size={18} />, href: '#' },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} />, href: '#' },
];

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ isMobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState('dashboard');

  return (
    <>
      {/* Desktop sidebar */}
      <motion.nav
        animate={{ width: collapsed ? 64 : 220 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden md:flex flex-col h-screen sticky top-0 z-40 overflow-hidden flex-shrink-0"
        style={{
          background: 'var(--bg-surface)',
          borderRight: '1px solid var(--border)',
        }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))' }}>
            <Zap size={16} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="font-bold tracking-tight whitespace-nowrap"
                style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)', fontSize: '1rem' }}
              >
                NeuralPath
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav items */}
        <ul className="flex-1 flex flex-col gap-1 p-3 mt-2" role="list">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveId(item.id)}
                className="relative w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors cursor-pointer"
                style={{
                  color: activeId === item.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                }}
                aria-current={activeId === item.id ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
              >
                {activeId === item.id && (
                  <motion.div
                    layoutId="nav-highlight"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'linear-gradient(135deg, rgba(99,179,237,0.12), rgba(128,90,213,0.08))' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex-shrink-0">{item.icon}</span>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.15 }}
                      className="relative z-10 whitespace-nowrap"
                      style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', letterSpacing: '0.02em' }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          ))}
        </ul>

        {/* Collapse toggle */}
        <div className="p-3 border-t" style={{ borderColor: 'var(--border)' }}>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center p-2 rounded-lg transition-colors hover:bg-white/5 cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 py-2"
        style={{
          background: 'rgba(13, 17, 23, 0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border)',
        }}
        aria-label="Mobile navigation"
      >
        {navItems.slice(0, 4).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveId(item.id)}
            className="relative flex flex-col items-center gap-1 p-2 rounded-xl transition-colors cursor-pointer"
            style={{ color: activeId === item.id ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
            aria-label={item.label}
          >
            {activeId === item.id && (
              <motion.div
                layoutId="mobile-nav-highlight"
                className="absolute inset-0 rounded-xl"
                style={{ background: 'rgba(99,179,237,0.1)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{item.icon}</span>
            <span className="relative z-10 text-[10px]" style={{ fontFamily: 'DM Mono, monospace' }}>
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </>
  );
}
