
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const difference = currentScrollY - lastScrollY.current;

        if (currentScrollY <= 80) {
          setVisible(true);
        } else if (difference > 5) {
          setVisible(false);
          setMenuOpen(false);
        } else if (difference < -5) {
          setVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking = false;
      });
    };

    lastScrollY.current = window.scrollY;

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6 transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="relative mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between rounded-full border border-white/10 bg-[#070735]/95 px-5 text-white shadow-2xl shadow-black/20 backdrop-blur-xl md:px-8">

        {/* Original Brand Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          aria-label="Trump 47 home"
          className="shrink-0 text-2xl font-black tracking-tight"
        >
          <span className="text-white">TRUMP</span>
          <span className="ml-2 text-[#C41220]">47</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          <Link href="/" className="nav-link">
            Home
          </Link>

          <Link href="#about" className="nav-link">
            About
          </Link>

          <Link href="#buy" className="nav-link">
            How to Buy
          </Link>

          <Link href="#faq" className="nav-link">
            FAQs
          </Link>
        </div>

        {/* Desktop CTA */}
        <Link
          href="#buy"
          className="hidden rounded-full bg-[#C41220] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a50f1a] hover:shadow-lg hover:shadow-[#C41220]/20 lg:inline-flex"
        >
          Speak to Support
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        {/* Mobile Menu */}
        <div
          className={`absolute left-0 right-0 top-[calc(100%+12px)] rounded-3xl border border-white/10 bg-[#101044] p-4 shadow-2xl shadow-black/40 transition-all duration-200 lg:hidden ${
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1">
            <Link href="/" onClick={closeMenus} className="mobile-nav-link">
              Home
            </Link>

            <Link href="#about" onClick={closeMenus} className="mobile-nav-link">
              About
            </Link>

            <Link href="#buy" onClick={closeMenus} className="mobile-nav-link">
              How to Buy
            </Link>

            <Link href="#faq" onClick={closeMenus} className="mobile-nav-link">
              FAQs
            </Link>

            <div className="my-2 border-t border-white/10" />

            <Link
              href="#buy"
              onClick={closeMenus}
              className="rounded-full bg-[#C41220] px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#a50f1a]"
            >
              Speak to Support
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
