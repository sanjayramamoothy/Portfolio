import { useEffect, useState } from "react";

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };
    const leave = () => setHidden(true);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed z-[100] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/40 mix-blend-difference transition-opacity duration-200"
        style={{
          left: pos.x,
          top: pos.y,
          opacity: hidden ? 0 : 1,
          transition: "left 120ms ease-out, top 120ms ease-out, opacity 200ms",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed z-[99] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          left: pos.x,
          top: pos.y,
          opacity: hidden ? 0 : 0.35,
          background:
            "radial-gradient(circle, oklch(1 0 0 / 0.15) 0%, transparent 60%)",
          transition: "left 300ms ease-out, top 300ms ease-out, opacity 300ms",
        }}
      />
    </>
  );
}
