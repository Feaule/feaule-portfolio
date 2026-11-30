"use client";
import { useEffect, useRef } from "react";

/**
 * Decorative ring that trails the pointer. This deliberately uses a batched
 * DOM write instead of GSAP so the site-wide enhancement has no animation
 * library dependency of its own.
 */
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!media.matches) return;

    const el = ring.current;
    if (!el) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let scale = 1;
    const paint = () => {
      frame = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
    };
    const schedulePaint = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      el.style.opacity = "1";
      schedulePaint();
    };
    const over = (event: PointerEvent) => {
      scale = (event.target as Element).closest("a, button, [data-cursor]") ? 1.8 : 1;
      schedulePaint();
    };
    const leave = () => { el.style.opacity = "0"; };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] size-8 rounded-full border border-accent opacity-0 mix-blend-difference transition-[opacity,transform] duration-300 ease-out"
    />
  );
}
