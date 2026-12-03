'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export const EditorialMark = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    className={className}
    aria-hidden="true"
  >
    <rect x="4" y="3" width="14" height="10" />
    <line x1="11" y1="3" x2="11" y2="21" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#E9E4DB]/95 backdrop-blur-md border-[#111311]/20'
          : 'bg-[#E9E4DB]/90 backdrop-blur-sm border-[#111311]/10'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 py-3.5">
        {/* Left: Monogram & Name */}
        <Link
          href="#home"
          aria-label="Danish Khan - Home"
          className="flex items-center gap-2.5 text-[#111311] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111311]"
        >
          <EditorialMark className="w-5 h-5 text-[#111311] transition-transform duration-300 group-hover:scale-110" />
          <span className="font-display text-2xl tracking-tight leading-none">
            DANISH KHAN
          </span>
          <span className="hidden sm:inline-block font-mono-label text-[11px] uppercase tracking-widest text-[#555955] border-l border-[#111311]/20 pl-2.5">
            DEV // OPS
          </span>
        </Link>

        {/* Center/Right: Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-7">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#111311]/75 hover:text-[#111311] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#111311] hover:after:w-full after:transition-all after:duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="bg-[#111311] text-[#E9E4DB] font-mono-label text-xs uppercase tracking-[0.16em] px-4 py-2.5 hover:bg-[#2a2e2a] transition-colors"
          >
            Hire Me →
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-[#111311]/25 text-[#111311] hover:bg-[#111311] hover:text-[#E9E4DB] transition-colors"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="md:hidden border-t border-[#111311]/15 bg-[#E9E4DB]">
          <ul className="mx-auto flex max-w-7xl flex-col px-6 py-4 space-y-1">
            {links.map((item, idx) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between py-2.5 border-b border-[#111311]/10 font-mono-label text-xs uppercase tracking-[0.18em] text-[#111311]"
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="text-[#555955]">0{idx + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
