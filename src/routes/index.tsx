import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Instagram,
  MapPin,
  Phone,
  ArrowUp,
  Code2,
  Palette,
  Cloud,
  Database,
  Wrench,
  Figma,
  Server,
  Sparkles,
  Star,
  ExternalLink,
  Award,
  GraduationCap,
  Briefcase,
  Rocket,
  Layers,
  Video,
  Monitor,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { CursorGlow } from "@/components/CursorGlow";
import { Navbar } from "@/components/Navbar";
import { Counter } from "@/components/Counter";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

/* ---------- helpers ---------- */

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
} as const;

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      variants={fade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        <span className="h-1 w-1 rounded-full bg-foreground" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Frontend Developer", "UI/UX Designer", "AI Enthusiast"];
  const [ri, setRi] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = roles[ri];
    const speed = del ? 40 : 80;
    const t = setTimeout(() => {
      const next = del ? current.slice(0, typed.length - 1) : current.slice(0, typed.length + 1);
      setTyped(next);
      if (!del && next === current) setTimeout(() => setDel(true), 1400);
      else if (del && next === "") {
        setDel(false);
        setRi((ri + 1) % roles.length);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [typed, del, ri]);

  return (
    <section id="top" className="relative isolate overflow-hidden pt-36 pb-24 sm:pt-40 sm:pb-32">
      {/* background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage:
            "linear-gradient(to right, oklch(1 0 0 / 0.6) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }} />
        <div className="animate-blob absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-white/[0.06] blur-3xl" />
        <div className="animate-blob absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-white/[0.05] blur-3xl" style={{ animationDelay: "4s" }} />
        <div className="animate-blob absolute bottom-0 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-white/[0.04] blur-3xl" style={{ animationDelay: "8s" }} />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
          <motion.span
            variants={fade}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-foreground/60" />
              <span className="relative h-2 w-2 rounded-full bg-foreground" />
            </span>
            Available for new opportunities
          </motion.span>

          <motion.h1
            variants={fade}
            className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I'm{" "}
            <span className="relative inline-block">
              <span className="text-gradient">HARIES</span>
              <br className="sm:hidden" />
              <span className="text-gradient"> PRASAD SK</span>
              <span className="absolute -bottom-2 left-0 h-1 w-24 rounded-full bg-foreground/80" />
            </span>
          </motion.h1>

          <motion.p variants={fade} className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-display text-lg text-muted-foreground sm:text-xl">
            <span className="text-foreground">{typed}</span>
            <span className="inline-block h-5 w-[2px] animate-pulse bg-foreground align-middle" />
          </motion.p>

          <motion.p variants={fade} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I design intuitive digital experiences, build modern web applications, and create
            impactful user interfaces that combine creativity with technology.
          </motion.p>

          <motion.div variants={fade} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.03]"
            >
              View Projects
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://drive.google.com/file/d/1ExiEZp7xqgHHEvEpVxCqqtbr2V5ByaBC/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-2xl border border-border bg-surface/60 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:bg-surface hover:scale-[1.03]"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-2xl border border-border bg-transparent px-5 py-3 text-sm font-semibold text-foreground transition-all hover:bg-surface/60 hover:scale-[1.03]"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </motion.div>

          <motion.div variants={fade} className="mt-12 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-display text-3xl font-bold text-foreground"><Counter to={3} suffix="" /></span>
              <span>Projects<br />Delivered</span>
            </div>
            <div className="hidden h-10 w-px bg-border sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-display text-3xl font-bold text-foreground"><Counter to={1} suffix="+" /></span>
              <span>Certifications<br />Earned</span>
            </div>
            <div className="hidden h-10 w-px bg-border sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-display text-3xl font-bold text-foreground"><Counter to={2} suffix="+" /></span>
              <span>Years of<br />Learning</span>
            </div>
          </motion.div>
        </motion.div>

        {/* right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative aspect-square">
            {/* Center card */}
            <div className="glass-strong glow-ring absolute inset-8 rounded-[32px] p-6">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                    portfolio.dev
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs leading-relaxed">
                  <div><span className="text-muted-foreground">const</span> <span className="text-foreground">dev</span> = &#123;</div>
                  <div className="pl-4"><span className="text-muted-foreground">name:</span> <span>'Haries',</span></div>
                  <div className="pl-4"><span className="text-muted-foreground">role:</span> <span>'Frontend Dev',</span></div>
                  <div className="pl-4"><span className="text-muted-foreground">stack:</span> <span>['React','UI/UX'],</span></div>
                  <div className="pl-4"><span className="text-muted-foreground">passion:</span> <span>'∞',</span></div>
                  <div>&#125;;</div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span>Building since 2022</span>
                  <span className="flex items-center gap-1"><Sparkles size={12} /> live</span>
                </div>
              </div>
            </div>

            {/* Floating chips */}
            {[
              { icon: <Code2 size={18} />, label: "React", pos: "-top-2 left-4", delay: "0s" },
              { icon: <Figma size={18} />, label: "Figma", pos: "top-8 -right-4", delay: "1s" },
              { icon: <Cloud size={18} />, label: "Azure", pos: "-bottom-2 right-8", delay: "2s" },
              { icon: <Database size={18} />, label: "SQL", pos: "bottom-16 -left-4", delay: "3s" },
            ].map((c) => (
              <div
                key={c.label}
                className={`animate-float absolute ${c.pos} flex items-center gap-2 rounded-2xl glass-strong px-3 py-2 text-xs font-medium shadow-lg`}
                style={{ animationDelay: c.delay }}
              >
                {c.icon}
                {c.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

const STATS = [
  { label: "Projects Completed", value: 3, suffix: "" },
  { label: "Certifications", value: 1, suffix: "+" },
  { label: "Technologies", value: 18, suffix: "+" },
  { label: "Years Learning", value: 2, suffix: "+" },
];

function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="About"
          title="Crafting ideas into digital reality"
          description="A passionate creator who blends design intuition with engineering discipline."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="glow-ring gradient-border relative aspect-[4/5] rounded-[32px] overflow-hidden">
              <img
                src="/profile.png"
                alt="Haries Prasad SK"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-8 text-center px-6">
                <h4 className="font-display text-2xl font-bold tracking-tight text-foreground">Haries Prasad SK</h4>
                <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">Frontend · Designer</p>
              </div>
              {/* corners */}
              {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((p, i) => (
                <span key={i} className={`absolute ${p} h-3 w-3 border-foreground/60`} style={{
                  borderTop: p.includes("top") ? "1px solid" : "",
                  borderBottom: p.includes("bottom") ? "1px solid" : "",
                  borderLeft: p.includes("left") ? "1px solid" : "",
                  borderRight: p.includes("right") ? "1px solid" : "",
                }} />
              ))}
            </div>
            <div className="animate-float absolute -bottom-6 -right-4 hidden rounded-2xl glass-strong px-4 py-3 text-xs shadow-lg sm:block">
              <div className="flex items-center gap-2">
                <Star size={14} />
                <span>Design-led engineer</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              I care deeply about details, motion, and clarity.
            </h3>
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>
                I'm passionate about UI/UX, frontend development, cloud computing, and artificial
                intelligence. I love turning complex ideas into elegant, human interfaces that
                simply feel right.
              </p>
              <p>
                From pixel-perfect landing pages to intelligent, cloud-powered products — I
                approach every project with a designer's eye and an engineer's rigor, solving
                real-world problems with taste.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="neu-soft rounded-2xl p-4 transition-transform hover:-translate-y-1"
                >
                  <div className="font-display text-3xl font-bold">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */

const SKILL_GROUPS = [
  { icon: <Code2 />, category: "Frontend", skills: [["HTML", 92], ["CSS", 90], ["JavaScript", 85], ["React", 82]] },
  { icon: <Server />, category: "Backend", skills: [["Python", 85], ["Java", 78]] },
  { icon: <Database />, category: "Database", skills: [["MySQL", 82], ["SQLite", 78]] },
  { icon: <Cloud />, category: "Cloud", skills: [["Microsoft Azure", 80], ["Azure AI", 75], ["Azure Fundamentals", 88]] },
  { icon: <Palette />, category: "UI/UX", skills: [["Figma", 90], ["Prototyping", 85], ["Design Systems", 82]] },
  { icon: <Wrench />, category: "Tools", skills: [["Git & GitHub", 88], ["VS Code", 95], ["Canva", 85], ["CapCut", 80]] },
] as const;

function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Skills"
          title="A toolkit built for craft"
          description="Selected technologies I use to design, build, and ship refined products."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div
              key={g.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-3xl glass gradient-border p-6 transition-all hover:-translate-y-1"
            >
              <div className="pointer-events-none absolute -inset-px -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(300px circle at 50% 0%, oklch(1 0 0 / 0.08), transparent 70%)" }} />
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-surface text-foreground">
                  {g.icon}
                </span>
                <h3 className="font-display text-lg font-semibold">{g.category}</h3>
              </div>
              <div className="mt-5 space-y-3">
                {g.skills.map(([name, pct]) => (
                  <div key={name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">{name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                        className="h-full rounded-full bg-foreground"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */

const EXPERIENCE = [
  {
    period: "2024 — Now",
    title: "Frontend Development",
    org: "Independent · Freelance",
    detail: "Building responsive, animated web interfaces with React, Tailwind, and modern tooling. Focus on performance, motion, and accessibility.",
  },
  {
    period: "2023 — Now",
    title: "UI/UX Design Practice",
    org: "Self-directed",
    detail: "Designing product interfaces in Figma — from wireframes and prototypes to full design systems for landing pages and mobile apps.",
  },
  {
    period: "2023 — 2024",
    title: "Academic Projects",
    org: "College",
    detail: "Delivered multiple full-stack academic projects in Python, Java, and SQL, applying real-world engineering to classroom problems.",
  },
  {
    period: "2024 — Now",
    title: "Cloud Learning Journey",
    org: "Microsoft Azure",
    detail: "Earned Azure AI Fundamentals; exploring AI services, deployment and cloud-native design patterns.",
  },
];

function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Journey"
          title="Experience & milestones"
          description="A timeline of the work, learning, and moments that shaped my craft."
        />

        <div className="relative mt-16 mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent sm:left-1/2" />
          <div className="space-y-8">
            {EXPERIENCE.map((e, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={e.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative grid grid-cols-1 sm:grid-cols-2 ${left ? "" : "sm:[&>*:first-child]:col-start-2"}`}
                >
                  <div className={`pl-12 sm:pl-0 ${left ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                    <div className="group glass rounded-3xl p-6 transition-all hover:-translate-y-1 hover:glow-ring">
                      <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                        {e.period}
                      </div>
                      <div className="mt-2 font-display text-xl font-bold">{e.title}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{e.org}</div>
                      <div className="mt-3 max-h-0 overflow-hidden text-sm text-muted-foreground opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                        {e.detail}
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full border border-border bg-foreground sm:left-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */

const PROJECTS = [
  {
    title: "Movie Ticket Booking System",
    desc: "Full-flow booking app with seat selection, showtimes, and secure payment mockups.",
    tags: ["Java", "MySQL", "Swing"],
    filter: "Web App",
  },
  {
    title: "World Coin",
    desc: "A conceptual crypto dashboard with live market cards and elegant data visualization.",
    tags: ["React", "API", "UI/UX"],
    filter: "Web App",
  },
  {
    title: "UI/UX Mobile App Design",
    desc: "A minimal wellness app design with an obsessive attention to type, motion, and hierarchy.",
    tags: ["Figma", "Prototype", "Design System"],
    filter: "Design",
  },
];

const FILTERS = ["All", "Web App", "Design"] as const;

function Projects() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const shown = PROJECTS.filter((p) => active === "All" || p.filter === active);

  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Selected work"
          title="Featured projects"
          description="A snapshot of the products, prototypes, and experiments I've been building."
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${active === f
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-surface/60 text-muted-foreground hover:text-foreground"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({
      transform: `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateZ(0)`,
    });
  };
  const onLeave = () => setStyle({ transform: "perspective(1000px) rotateX(0) rotateY(0)" });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: i * 0.05 }}
      className="group"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ ...style, transition: "transform 300ms ease-out" }}
        className="relative overflow-hidden rounded-3xl glass gradient-border"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-white/[0.03]" />
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, oklch(1 0 0 / 0.2) 0, transparent 40%), radial-gradient(circle at 70% 70%, oklch(1 0 0 / 0.12) 0, transparent 45%)",
          }} />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-4xl font-bold text-foreground/25">
              {p.title.split(" ").map(w => w[0]).slice(0, 2).join("")}
            </span>
          </div>
          <span className="absolute left-4 top-4 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted-foreground backdrop-blur">
            {p.filter}
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-xl font-bold tracking-tight">{p.title}</h3>
            <ArrowUpRight size={18} className="mt-1 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-border bg-surface/60 px-2.5 py-1 text-[11px] text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 flex gap-2">
            <a href="#" className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/60 px-3.5 py-2 text-xs font-semibold transition-colors hover:bg-surface">
              <Github size={14} /> Code
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-xl bg-foreground px-3.5 py-2 text-xs font-semibold text-background transition-transform hover:scale-105">
              <ExternalLink size={14} /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- Certifications ---------- */

const CERTS = [
  { title: "Microsoft Azure AI Fundamentals", issuer: "Microsoft", year: "2024" },
];

function Certifications() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="certifications" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications & credentials"
          description="Recognized certifications that back my practice across cloud, design, and development."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTS.map((c, i) => (
            <motion.button
              key={c.title}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group text-left glass gradient-border rounded-3xl p-6 transition-all hover:-translate-y-1 hover:glow-ring"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-surface">
                  <Award size={18} />
                </span>
                <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  {c.year}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
              <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                View certificate <ArrowUpRight size={12} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-background/70 p-6 backdrop-blur-lg"
            onClick={() => setOpen(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl glass-strong glow-ring"
            >
              <div className="aspect-[16/10] border-b border-border relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.1] via-transparent to-transparent" />
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <Award className="mx-auto text-foreground/40" size={64} />
                    <p className="mt-3 font-display text-2xl font-bold">{CERTS[open].title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Issued by {CERTS[open].issuer} · {CERTS[open].year}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-5">
                <p className="text-sm text-muted-foreground">Preview only — full credential available on request.</p>
                <button onClick={() => setOpen(null)} className="rounded-xl border border-border bg-surface px-4 py-2 text-sm">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}



/* ---------- Contact ---------- */

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (form.name.trim().length < 2) err.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = "Enter a valid email.";
    if (form.subject.trim().length < 2) err.subject = "Add a short subject.";
    if (form.message.trim().length < 10) err.message = "Message is a bit short.";
    setErrors(err);

    if (Object.keys(err).length === 0) {
      setSending(true);
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "your_service_id";
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "your_template_id";
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "your_public_key";

      emailjs
        .send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
          publicKey
        )
        .then(
          () => {
            setSending(false);
            setSent(true);
            setForm({ name: "", email: "", subject: "", message: "" });
            setTimeout(() => setSent(false), 4000);
          },
          (error) => {
            setSending(false);
            console.error("EmailJS send failed:", error);
            setErrors({ submit: "Failed to send message. Please check your credentials or try again later." });
          }
        );
    }
  };

  const socials = [
    { icon: <Github size={16} />, label: "GitHub", href: "https://github.com/hariesprasad2007-rgb" },
    { icon: <Linkedin size={16} />, label: "LinkedIn", href: "https://www.linkedin.com/in/haries-prasad-s-k?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
    { icon: <Instagram size={16} />, label: "Instagram", href: "https://www.instagram.com/enzo___28?utm_source=qr" },
  ];

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something great"
          description="Have a project, opportunity, or just want to say hi? My inbox is open."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass gradient-border rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold">Get in touch</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer email or DMs? Reach me directly — I usually reply within a day.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface"><Mail size={16} /></span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
                  <div className="text-sm">
                    <a href="mailto:hariesprasad2007@gmail.com" className="hover:text-foreground transition-colors">hariesprasad2007@gmail.com</a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface"><Phone size={16} /></span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                  <div className="text-sm">
                    <a href="tel:+919123510076" className="hover:text-foreground transition-colors">+91 9123510076</a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface"><MapPin size={16} /></span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Location</div>
                  <div className="text-sm">India</div>
                </div>
              </li>
            </ul>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Socials</div>
              <div className="mt-3 flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface/60 text-muted-foreground transition-all hover:-translate-y-1 hover:text-foreground hover:glow-ring"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="glass gradient-border rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" value={form.name} error={errors.name}
                onChange={(v) => setForm({ ...form, name: v })} placeholder="Your name" />
              <Field label="Email" name="email" value={form.email} error={errors.email}
                onChange={(v) => setForm({ ...form, email: v })} placeholder="you@domain.com" />
            </div>
            <div className="mt-4">
              <Field label="Subject" name="subject" value={form.subject} error={errors.subject}
                onChange={(v) => setForm({ ...form, subject: v })} placeholder="Project inquiry" />
            </div>
            <div className="mt-4">
              <label className="block text-xs uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                maxLength={1200}
                placeholder="Tell me a little about your idea…"
                className="mt-2 w-full resize-none rounded-2xl border border-border bg-surface/60 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground/40"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={sending}
              className="group mt-6 inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-3 text-sm font-semibold text-background transition-all hover:scale-[1.02] disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send Message"}
              {!sending && <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
            </button>

            {errors.submit && <p className="mt-4 text-sm text-destructive">{errors.submit}</p>}

            <AnimatePresence>
              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-sm text-foreground"
                >
                  Thanks! Your message has been received. I'll get back to you shortly.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, name, value, onChange, placeholder, error,
}: {
  label: string; name: string; value: string; onChange: (v: string) => void; placeholder?: string; error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={200}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-border bg-surface/60 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground/40"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="relative border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-lg">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-border bg-surface">HP</span>
              Haries Prasad SK
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Design-led frontend developer crafting premium digital experiences.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Quick Links</div>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {["About", "Skills", "Projects", "Certificates", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Social</div>
            <div className="mt-4 flex gap-2">
              {[
                { icon: <Github key="g" size={16} />, href: "https://github.com/hariesprasad2007-rgb" },
                { icon: <Linkedin key="l" size={16} />, href: "https://www.linkedin.com/in/haries-prasad-s-k?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
                { icon: <Instagram key="i" size={16} />, href: "https://www.instagram.com/enzo___28?utm_source=qr" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface/60 text-muted-foreground transition-all hover:-translate-y-1 hover:text-foreground"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Haries Prasad SK. All rights reserved.</p>
          <p>Designed & built with care.</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Back to top ---------- */

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-[55] grid h-11 w-11 place-items-center rounded-2xl glass-strong glow-ring text-foreground transition-transform hover:-translate-y-1"
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ---------- Loading screen ---------- */

function Loader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[200] grid place-items-center bg-background"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-surface font-display text-2xl font-bold">
              HP
            </div>
            <div className="relative h-1 w-40 overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 bg-foreground"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Page ---------- */

function PortfolioPage() {
  return (
    <div className="relative">
      <Loader />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
