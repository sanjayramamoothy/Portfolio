import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-foreground"
      />
      <header
        className={`fixed top-4 left-1/2 z-[60] -translate-x-1/2 w-[min(1200px,calc(100%-2rem))] rounded-2xl transition-all duration-500 ${
          scrolled ? "glass-strong glow-ring" : "glass"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg tracking-tight">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-border bg-surface">
              HP
            </span>
            <span className="hidden sm:inline">Haries.</span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-surface/60 text-muted-foreground transition-all hover:text-foreground hover:scale-105"
            >
              {isLight ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center rounded-xl bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform hover:scale-[1.03]"
            >
              Let's talk
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="lg:hidden grid h-9 w-9 place-items-center rounded-xl border border-border bg-surface/60"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border px-3 pb-3 pt-2">
            <div className="grid gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-surface hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
