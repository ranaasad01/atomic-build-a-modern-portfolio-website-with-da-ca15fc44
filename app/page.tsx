"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { APP_NAME, APP_TAGLINE, APP_EMAIL } from "@/lib/data";
import { ArrowRight, Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Mail, Star, Code, Layout, Sparkles, Terminal, Activity, FileCode, Check, Eye, Heart, ArrowUp, Download } from 'lucide-react';
import { useTranslations } from "next-intl";

// ─── Inline data ────────────────────────────────────────────────────────────

const projects = [
  {
    id: "1",
    title: "Luminary Design System",
    description:
      "A comprehensive component library built for scale. Includes 80+ accessible components, dark mode support, and a Figma kit used by 12 product teams.",
    tags: ["React", "TypeScript", "Storybook", "Radix UI"],
    image: "https://cdn.prod.website-files.com/5e60642a30fed6e8bad55789/5f374060a5fdcb0681140afc_LDC_meta-image-2.png",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "2",
    title: "Orbit Analytics Dashboard",
    description:
      "Real-time SaaS analytics platform processing 2M+ events per day. Features interactive charts, cohort analysis, and a custom query builder.",
    tags: ["Next.js", "Recharts", "Prisma", "PostgreSQL"],
    image: "https://i.ytimg.com/vi/glCQ5z3yMno/maxresdefault.jpg",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Pulse E-Commerce Engine",
    description:
      "Headless commerce storefront with sub-100ms page loads, AI-powered recommendations, and a seamless checkout flow that lifted conversions by 34%.",
    tags: ["Next.js", "Shopify", "Tailwind", "Vercel"],
    image: "https://www.leahyconsulting.com/wp-content/uploads/2015/05/pulse-ecommerce-logo-white-transparent.png",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: "4",
    title: "Vanta 3D Portfolio",
    description:
      "Experimental creative portfolio using WebGL and Three.js for immersive 3D scene transitions. Awarded Site of the Day on Awwwards.",
    tags: ["Three.js", "GLSL", "GSAP", "WebGL"],
    image: "https://picsum.photos/seed/24b4e955493b/800/600",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

const skills = [
  { name: "React", category: "Frontend", level: 98 },
  { name: "Next.js", category: "Frontend", level: 96 },
  { name: "TypeScript", category: "Language", level: 94 },
  { name: "Node.js", category: "Backend", level: 88 },
  { name: "Tailwind CSS", category: "Styling", level: 97 },
  { name: "Framer Motion", category: "Animation", level: 90 },
  { name: "PostgreSQL", category: "Database", level: 82 },
  { name: "GraphQL", category: "API", level: 85 },
  { name: "Three.js", category: "3D/WebGL", level: 75 },
  { name: "Figma", category: "Design", level: 88 },
  { name: "Docker", category: "DevOps", level: 78 },
  { name: "AWS", category: "Cloud", level: 80 },
];

const testimonials = [
  {
    id: "t1",
    name: "Sarah Chen",
    role: "Head of Product, Luminary",
    avatar: "http://blog.greggant.com/images/posts/2019-04-25-figma/Figma.png",
    quote:
      "Alex delivered a design system that our entire engineering org adopted in weeks. The attention to accessibility and developer experience was exceptional.",
    stars: 5,
  },
  {
    id: "t2",
    name: "Marcus Webb",
    role: "CTO, Orbit Labs",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/JMarcus_Webb.JPG/960px-JMarcus_Webb.JPG",
    quote:
      "The analytics dashboard Alex built handles traffic spikes we never anticipated. Clean architecture, beautiful UI, and shipped two weeks ahead of schedule.",
    stars: 5,
  },
  {
    id: "t3",
    name: "Priya Nair",
    role: "Founder, Pulse Commerce",
    avatar: "https://img.etimg.com/thumb/width-1200,height-1200,imgsize-1309092,resizemode-75,msid-122368466/industry/cons-products/fmcg/priya-nairs-playbook-how-hindustan-unilevers-new-ceo-built-global-brands-with-indian-roots.jpg",
    quote:
      "Our conversion rate jumped 34% after the new storefront launched. Alex understood the business goals, not just the technical requirements.",
    stars: 5,
  },
];

const services = [
  {
    icon: Layout,
    title: "UI Engineering",
    description:
      "Pixel-perfect interfaces built with React and Next.js. Accessible, performant, and ready for production at any scale.",
  },
  {
    icon: Terminal,
    title: "Full-Stack Development",
    description:
      "End-to-end product development from database schema to deployed API. Node, PostgreSQL, GraphQL, and serverless functions.",
  },
  {
    icon: Sparkles,
    title: "Motion & Interaction",
    description:
      "Choreographed animations and micro-interactions that make products feel alive. Framer Motion, GSAP, and WebGL.",
  },
  {
    icon: FileCode,
    title: "Design Systems",
    description:
      "Scalable component libraries with Storybook, Radix UI, and Figma tokens. Built for teams that ship fast.",
  },
];

const stats = [
  { value: "5+", label: "Years of experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "98%", label: "Client satisfaction" },
  { value: "12", label: "Open-source packages" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="fill-purple-400 text-purple-400" />
      ))}
    </div>
  );
}

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const barVariant: Variants = {
    hidden: { width: "0%" },
    visible: {
      width: `${level}%`,
      transition: { duration: 1, ease: "easeOut", delay },
    },
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white/80">{name}</span>
        <span className="text-xs text-white/40">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-purple-400"
          variants={barVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        />
      </div>
    </div>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const shouldReduce = useReducedMotion();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSent, setFormSent] = useState(false);

  function handleFormChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormSent(true);
  }

  const motionProps = shouldReduce
    ? {}
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } };

  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-purple-800/8 blur-[80px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                {t("hero.badge")}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-balance"
            >
              {t("hero.greeting")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-200">
                {APP_NAME}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/50 leading-relaxed max-w-lg text-pretty"
            >
              {t("hero.description")}
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-purple-500 hover:bg-purple-400 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_36px_rgba(168,85,247,0.55)]"
              >
                {t("hero.cta_primary")}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/8 text-white/80 hover:text-white font-semibold text-sm transition-all duration-300"
              >
                {t("hero.cta_secondary")}
                <Mail size={16} />
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-8 pt-4 border-t border-white/5"
            >
              {stats.map((s) => (
                <div key={s.label} className="space-y-0.5">
                  <p className="text-2xl font-bold text-white tracking-tight">{s.value}</p>
                  <p className="text-xs text-white/40">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: avatar / visual */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center md:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/30 to-transparent blur-2xl" />
              <div className="absolute inset-2 rounded-full border border-purple-500/20" />
              <img
                src="https://picsum.photos/seed/d0cb2a105b53/800/600"
                alt={`${APP_NAME} portrait`}
                className="relative w-full h-full object-cover rounded-full border border-white/10 shadow-[0_0_60px_rgba(168,85,247,0.2)]"
              />
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#161616] border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              >
                <Activity size={14} className="text-purple-400" />
                <span className="text-xs font-semibold text-white/80">{t("hero.available")}</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -right-4 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#161616] border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              >
                <Code size={14} className="text-purple-400" />
                <span className="text-xs font-semibold text-white/80">{t("hero.stack")}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image side */}
            <motion.div
              variants={slideInLeft}
              {...motionProps}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto md:mx-0">
                <img
                  src="https://cloud.wallsflow.com/posts/2025-08/074e1517cb_alex-mercer-prototype.webp"
                  alt="Alex Mercer workspace"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
              </div>
              {/* Decorative offset border */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border border-purple-500/20 max-w-sm mx-auto md:mx-0 pointer-events-none" />
            </motion.div>

            {/* Copy side */}
            <motion.div
              variants={staggerContainer}
              {...motionProps}
              className="space-y-6"
            >
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold uppercase tracking-widest text-purple-400"
              >
                {t("about.label")}
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance"
              >
                {t("about.title")}
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                {t("about.body1")}
              </motion.p>
              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                {t("about.body2")}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 pt-2">
                {["React", "Next.js", "TypeScript", "Node.js", "Figma", "AWS"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 border border-purple-500/20 text-purple-300"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.div variants={fadeInUp} className="flex gap-4 pt-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-500 hover:bg-purple-400 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  {t("about.cta")}
                  <ArrowRight size={14} />
                </a>
                <a
                  href="/resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/8 text-white/70 hover:text-white font-semibold text-sm transition-all duration-300"
                >
                  {t("about.resume")}
                  <Download size={14} />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0d0d0d] relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            {...motionProps}
            className="space-y-16"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4 max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                {t("services.label")}
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
                {t("services.title")}
              </h2>
              <p className="text-white/50 leading-relaxed text-pretty">
                {t("services.subtitle")}
              </p>
            </motion.div>

            {/* Bento grid */}
            <motion.div
              variants={staggerContainer}
              {...motionProps}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {services.map((svc, i) => {
                const Icon = svc.icon;
                const isLarge = i === 0 || i === 3;
                return (
                  <motion.div
                    key={svc.title}
                    variants={scaleIn}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className={`group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-purple-500/20 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)] ${isLarge ? "md:col-span-1" : ""}`}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                        <Icon size={20} className="text-purple-400" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">{svc.title}</h3>
                      <p className="text-white/50 leading-relaxed text-sm text-pretty">{svc.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      <section id="projects" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <motion.div
            variants={staggerContainer}
            {...motionProps}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                {t("projects.label")}
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
                {t("projects.title")}
              </h2>
            </motion.div>
            <motion.p variants={fadeInUp} className="text-white/50 max-w-sm leading-relaxed text-pretty">
              {t("projects.subtitle")}
            </motion.p>
          </motion.div>

          {/* Featured project — full width */}
          {projects.filter((p) => p.featured).slice(0, 1).map((p) => (
            <motion.div
              key={p.id}
              variants={fadeIn}
              {...motionProps}
              className="group relative rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/20 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-16px_rgba(0,0,0,0.4)]"
            >
              <div className="aspect-[16/7] relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                <div className="flex flex-wrap gap-2 mb-4">
                  {(p.tags ?? []).map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-medium bg-purple-500/20 border border-purple-500/30 text-purple-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-white/60 max-w-xl leading-relaxed text-sm mb-6 text-pretty">{p.description}</p>
                <div className="flex gap-3">
                  {p.liveUrl && (
                    <a href={p.liveUrl} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500 hover:bg-purple-400 text-white text-sm font-semibold transition-all duration-200">
                      <Eye size={14} />
                      {t("projects.live")}
                    </a>
                  )}
                  {p.githubUrl && (
                    <a href={p.githubUrl} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm font-semibold transition-all duration-200">
                      <Github size={14} />
                      {t("projects.code")}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Grid of remaining projects */}
          <motion.div
            variants={staggerContainer}
            {...motionProps}
            className="grid md:grid-cols-3 gap-6"
          >
            {projects.slice(1).map((p) => (
              <motion.div
                key={p.id}
                variants={scaleIn}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/20 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] bg-[#0d0d0d]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(p.tags ?? []).slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-full text-xs font-medium bg-white/5 border border-white/8 text-white/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed line-clamp-2 text-pretty">{p.description}</p>
                  <div className="flex gap-2 pt-1">
                    {p.liveUrl && (
                      <a href={p.liveUrl} className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-200">
                        <Eye size={12} />
                        {t("projects.live")}
                      </a>
                    )}
                    {p.githubUrl && (
                      <a href={p.githubUrl} className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/40 hover:text-white/70 transition-colors duration-200 ml-3">
                        <Github size={12} />
                        {t("projects.code")}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 md:py-32 bg-[#0d0d0d] relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            {...motionProps}
            className="space-y-16"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4 max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                {t("skills.label")}
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
                {t("skills.title")}
              </h2>
              <p className="text-white/50 leading-relaxed text-pretty">
                {t("skills.subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-x-16 gap-y-6">
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.05} />
              ))}
            </div>

            {/* Category pills */}
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-3">
              {Array.from(new Set(skills.map((s) => s.category))).map((cat) => (
                <span
                  key={cat}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold border border-white/8 bg-white/[0.03] text-white/50"
                >
                  {cat}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <motion.div
            variants={staggerContainer}
            {...motionProps}
            className="text-center space-y-4 max-w-2xl mx-auto"
          >
            <motion.p variants={fadeInUp} className="text-xs font-semibold uppercase tracking-widest text-purple-400">
              {t("testimonials.label")}
            </motion.p>
            <motion.h2 variants={fadeInUp} className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
              {t("testimonials.title")}
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            {...motionProps}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((tm) => (
              <motion.div
                key={tm.id}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-purple-500/15 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)] space-y-6"
              >
                <div className="absolute top-6 right-6 opacity-10">
                  <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
                    <path d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0l1.6 2.4C10.4 3.6 7.6 6.4 7.2 10.4H12V24H0zm20 0V14.4C20 6.4 24.8 1.6 34.4 0L36 2.4C30.4 3.6 27.6 6.4 27.2 10.4H32V24H20z" fill="white" />
                  </svg>
                </div>
                <StarRating count={tm.stars} />
                <p className="text-white/70 leading-relaxed text-sm text-pretty">{tm.quote}</p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <img
                    src={tm.avatar}
                    alt={tm.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{tm.name}</p>
                    <p className="text-xs text-white/40">{tm.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32 bg-[#0d0d0d] relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-purple-600/8 blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              {...motionProps}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                  {t("contact.label")}
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-balance">
                  {t("contact.title")}
                </h2>
                <p className="text-white/50 leading-relaxed text-pretty">
                  {t("contact.subtitle")}
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-4">
                {[
                  { icon: Mail, label: t("contact.email_label"), value: APP_EMAIL, href: `mailto:${APP_EMAIL}` },
                  { icon: Github, label: "GitHub", value: "github.com/alexmercer", href: "https://github.com" },
                  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/alexmercer", href: "https://linkedin.com" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-purple-500/20 hover:bg-white/[0.04] transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300 flex-shrink-0">
                        <Icon size={16} className="text-purple-400" />
                      </div>
                      <div>
                        <p className="text-xs text-white/40 font-medium">{item.label}</p>
                        <p className="text-sm text-white/80 font-semibold">{item.value}</p>
                      </div>
                      <ArrowRight size={14} className="text-white/20 group-hover:text-purple-400 ml-auto transition-colors duration-200" />
                    </a>
                  );
                })}
              </motion.div>

              <motion.div variants={fadeInUp} className="flex items-center gap-3">
                {[
                  { icon: Github, href: "https://github.com", label: "GitHub" },
                  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:border-purple-500/20 hover:bg-purple-500/10 text-white/40 hover:text-purple-400 transition-all duration-300"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </motion.div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              variants={slideInRight}
              {...motionProps}
              className="relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-16px_rgba(0,0,0,0.3)]"
            >
              {formSent ? (
                <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                    <Check size={28} className="text-purple-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{t("contact.sent_title")}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{t("contact.sent_body")}</p>
                  <button
                    onClick={() => { setFormSent(false); setFormState({ name: "", email: "", message: "" }); }}
                    className="mt-4 px-5 py-2 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm font-semibold transition-all duration-300"
                  >
                    {t("contact.send_another")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-white/50 uppercase tracking-wider" htmlFor="name">
                      {t("contact.field_name")}
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleFormChange}
                      placeholder={t("contact.placeholder_name")}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 hover:border-white/15 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/30 text-white placeholder-white/25 text-sm transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-white/50 uppercase tracking-wider" htmlFor="email">
                      {t("contact.field_email")}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleFormChange}
                      placeholder={t("contact.placeholder_email")}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 hover:border-white/15 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/30 text-white placeholder-white/25 text-sm transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-white/50 uppercase tracking-wider" htmlFor="message">
                      {t("contact.field_message")}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleFormChange}
                      placeholder={t("contact.placeholder_message")}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 hover:border-white/15 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/30 text-white placeholder-white/25 text-sm transition-all duration-200 resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_36px_rgba(168,85,247,0.55)] flex items-center justify-center gap-2"
                  >
                    {t("contact.submit")}
                    <ArrowRight size={16} />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}