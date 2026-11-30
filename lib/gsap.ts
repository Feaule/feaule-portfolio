"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * GSAP core shared by interactive components. Plugins deliberately live in
 * feature modules so routes only include the capabilities they actually use.
 */
export { gsap, useGSAP };

/** Media queries shared by gsap.matchMedia() in both styles. */
export const MQ = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 768px)",
} as const;
