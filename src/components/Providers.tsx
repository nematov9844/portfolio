"use client";
import { MotionConfig } from "framer-motion";
import { useEffect, useRef } from "react";

/** Honours prefers-reduced-motion for every framer-motion animation, plus scroll progress bar and card spotlight. */
export function Providers({ children }: { children: React.ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => { raf = 0; const el = document.documentElement; const max = el.scrollHeight - el.clientHeight; bar.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as Element | null)?.closest?.(".card") as HTMLElement | null; if (!card) return;
      const r = card.getBoundingClientRect(); card.style.setProperty("--cx", `${e.clientX - r.left}px`); card.style.setProperty("--cy", `${e.clientY - r.top}px`);
    };
    update(); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll); document.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); document.removeEventListener("pointermove", onMove); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <MotionConfig reducedMotion="user"><div ref={bar} className="progress no-print" aria-hidden="true" />{children}</MotionConfig>;
}
