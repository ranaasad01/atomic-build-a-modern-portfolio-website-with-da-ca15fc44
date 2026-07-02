"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navLinks, APP_NAME, APP_EMAIL } from "@/lib/data";
import { Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Mail, ArrowUp } from 'lucide-react';
import { fadeInUp, staggerContainer } from "@/lib/motion";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: Github,
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    icon: Twitter,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: `mailto:${APP_EMAIL}`,
    icon: Mail,
  },
];

export default function Footer() {
  const pathname = usePathname();

  function handleAnchorClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (pathname === "/" && href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0a]">
      {/* Subtle glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {/* Brand */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight text-white hover:text-purple-400 transition-colors duration-200 inline-block"
            >
              <span className="text-purple-400">{"{"}</span>
              {APP_NAME}
              <span className="text-purple-400">{"}"}</span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Crafting immersive digital experiences with modern web
              technologies. Open to new opportunities.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      s.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={s.label}
                    className="p-2 rounded-lg text-white/40 hover:text-purple-400 hover:bg-purple-500/10 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Nav links */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30">
              Navigation
            </p>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                if (link.href.startsWith("#")) {
                  const dest =
                    pathname === "/" ? link.href : "/" + link.href;
                  return (
                    <Link
                      key={link.href}
                      href={dest}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      className="text-sm text-white/40 hover:text-white transition-colors duration-200 w-fit"
                    >
                      {link.label}
                    </Link>
                  );
                }
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors duration-200 w-fit"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30">
              Get in touch
            </p>
            <a
              href={`mailto:${APP_EMAIL}`}
              className="text-sm text-white/40 hover:text-purple-400 transition-colors duration-200 block"
            >
              {APP_EMAIL}
            </a>
            <p className="text-sm text-white/30">
              Available for freelance projects and full-time roles.
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} {APP_NAME}. Crafted with care.
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-full border border-white/10 text-white/30 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all duration-200"
          >
            <ArrowUp size={14} />
          </button>
        </motion.div>
      </div>
    </footer>
  );
}