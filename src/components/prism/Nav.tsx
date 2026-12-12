'use client';
import { PublicDemoImg } from '@/src/components/PublicDemoImage'

import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from './utils/cn';
import { ThemeToggle } from './ThemeToggle';
import { Mark } from '../resonance/Mark';
import { Button } from './Button';

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}
export interface NavDropdownItem {
  label: string;
  sublabel?: string;
  href: string;
}
export interface NavProps {
  items: NavItem[];
  dropdownItems?: NavDropdownItem[];
  cta?: { label: string; href: string };
  cinematic?: boolean;
  logoSrc?: string;
  logoText?: string;
  logoHref?: string;
  activeHref?: string;
}

/**
 * Prism Nav — fixed frosted bar (`.site-nav`), centered rainbow-underline links,
 * outline-only violet CTA (fills on hover; DESIGN.md → Buttons), mobile frosted overlay.
 */
export function Nav({
  items,
  dropdownItems = [],
  cta,
  cinematic = false,
  logoSrc,
  logoText = 'Vibrana',
  logoHref = '/',
  activeHref,
}: NavProps) {
  const menu = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    const wide = window.matchMedia(cinematic ? '(min-width: 940px)' : '(min-width: 1280px)');
    const closeOnResize = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener('change', closeOnResize);
    return () => wide.removeEventListener('change', closeOnResize);
  }, [cinematic, isOpen]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // A tap or click that follows a hover-open keeps the panel open instead of toggling it shut.
  const openedByHover = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  return (
    <>
      <nav className={cn("site-nav", cinematic && "res-nav")} aria-label="Main">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          {/* Logo */}
          <Link href={logoHref} className="nav-logo flex items-center gap-3 text-lg">
            {logoSrc ? <PublicDemoImg src={logoSrc} alt="" className="h-8 w-auto" /> : <Mark />}
            {logoText}
          </Link>

          {/* Centered links (desktop) */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 xl:block res-links">
            <div className="nav-links">
              {items.map((item) =>
                item.hasDropdown ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      openedByHover.current = !isDropdownOpen
                      setIsDropdownOpen(true)
                    }}
                    onMouseLeave={() => {
                      openedByHover.current = false
                      setIsDropdownOpen(false)
                    }}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsDropdownOpen(false)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape' && isDropdownOpen) {
                        setIsDropdownOpen(false)
                        triggerRef.current?.focus()
                      }
                    }}
                  >
                    <button
                      ref={triggerRef}
                      className="nav-dropdown-trigger flex items-center gap-1"
                      type="button"
                      aria-expanded={isDropdownOpen}
                      aria-controls={panelId}
                      onClick={() => {
                        if (openedByHover.current) {
                          openedByHover.current = false
                          return
                        }
                        setIsDropdownOpen((open) => !open)
                      }}
                    >
                      {item.label}
                      <ChevronDown size={12} />
                    </button>
                    <AnimatePresence>
                      {isDropdownOpen && dropdownItems.length > 0 && (
                        // pt-3 bridges trigger and panel, so the pointer never crosses a dead gap.
                        <div id={panelId} className="absolute left-0 top-full z-50 pt-3">
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="nav-dropdown-panel w-[300px] overflow-hidden rounded-xl py-2"
                            style={{
                              background: 'var(--surface-inset)',
                              border: '1px solid var(--border-subtle)',
                              backdropFilter: 'blur(20px)',
                              boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
                            }}
                          >
                            {dropdownItems.map((d) => (
                              <Link
                                key={d.label}
                                href={d.href}
                                onClick={() => setIsDropdownOpen(false)}
                                className="transition-colors hover:bg-[rgba(124,58,237,0.06)]"
                              >
                                <div className="type-sm font-display font-semibold text-primary-token">{d.label}</div>
                                {d.sublabel && <div className="type-xs mt-0.5 text-tertiary-token">{d.sublabel}</div>}
                              </Link>
                            ))}
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(activeHref === item.href && 'active')}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* Right: CTA + mobile toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block res-toggle">
              <ThemeToggle />
            </div>
            {cta && cinematic ? (
              <Link className="res-talk" href={cta.href}>{cta.label} <ArrowUpRight size={17} /></Link>
            ) : cta && (
              <div className="hidden lg:block">
                <Button href={cta.href} size="sm" showArrow>
                  {cta.label}
                </Button>
              </div>
            )}
            <button
              type="button"
              onClick={() => { menu.current?.showModal(); setIsOpen(true); }}
              className="res-menu flex h-11 w-11 items-center justify-center text-ink-secondary xl:hidden"
              aria-expanded={isOpen}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      <dialog
        ref={menu}
        className="res-overlay"
        aria-label="Navigation"
        onClose={() => setIsOpen(false)}
      >
        {isOpen && (
          <>
            {/* Visible close button for discoverability */}
            <button
              type="button"
              onClick={() => menu.current?.close()}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-ink-secondary"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            <div className="flex min-h-full flex-col items-center justify-center gap-6 py-20">
              <ThemeToggle />
              {items.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => menu.current?.close()}
                    className="font-display text-3xl font-semibold text-primary-token"
                  >
                    {item.label}
                  </Link>
                  {item.hasDropdown && dropdownItems.length > 0 && (
                    <div className="mt-3 flex flex-col items-center gap-2">
                      {dropdownItems.map((d) => (
                        <Link
                          key={d.label}
                          href={d.href}
                          onClick={() => menu.current?.close()}
                          className="type-sm text-secondary-token"
                        >
                          {d.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              {cta && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: items.length * 0.08 }}
                >
                  <Button href={cta.href} onClick={() => menu.current?.close()} showArrow className="mt-4">
                    {cta.label}
                  </Button>
                </motion.div>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
