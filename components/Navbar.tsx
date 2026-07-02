"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, navCTA, APP_NAME } from "@/lib/data";
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function handleAnchorClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (pathname === "/" && href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  }

  function renderLink(
    link: { label: string; href: string },
    className: string
  ) {
    if (link.href.startsWith("#")) {
      const dest = pathname === "/" ? link.href : "/" + link.href;
      return (
        <Link
          key={link.href}
          href={dest}
          className={className}
          onClick={(e) => handleAnchorClick(e, link.href)}
        >
          {link.label}
        </Link>
      );
    }
    return (
      <Link key={link.href} href={link.href} className={className}>
        {link.label}
      </Link>
    );
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0f0f0f]/90 backdrop-blur-xl border-b border-white/5 shadow-[0_1px_0_rgba(255,255,255,0.04)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-white hover:text-purple-400 transition-colors duration-200"
          >
            <span className="text-purple-400">{"{"}</span>
            {APP_NAME}
            <span className="text-purple-400">{"}"}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.slice(1).map((link) =>
              renderLink(
                link,
                "px-4 py-2 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200 font-medium"
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {(() => {
              const dest =
                pathname === "/"
                  ? navCTA.href
                  : "/" + navCTA.href;
              return (
                <Link
                  href={dest}
                  onClick={(e) => handleAnchorClick(e, navCTA.href)}
                  className="px-5 py-2 text-sm font-semibold rounded-full bg-purple-500 hover:bg-purple-400 text-white transition-all duration-200 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_28px_rgba(168,85,247,0.5)]"
                >
                  {navCTA.label}
                </Link>
              );
            })()}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 z-40 bg-[#0f0f0f]/95 backdrop-blur-xl border-b border-white/5 md:hidden"
          >
            <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.slice(1).map((link) =>
                renderLink(
                  link,
                  "px-4 py-3 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200 font-medium block"
                )
              )}
              {(() => {
                const dest =
                  pathname === "/"
                    ? navCTA.href
                    : "/" + navCTA.href;
                return (
                  <Link
                    href={dest}
                    onClick={(e) => handleAnchorClick(e, navCTA.href)}
                    className="mt-2 px-4 py-3 text-sm font-semibold rounded-full bg-purple-500 hover:bg-purple-400 text-white text-center transition-all duration-200"
                  >
                    {navCTA.label}
                  </Link>
                );
              })()}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}