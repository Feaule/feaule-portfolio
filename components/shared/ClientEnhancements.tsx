"use client";
import dynamic from "next/dynamic";

// Decorative only: keep it out of the critical client path and SSR output.
const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });

export default function ClientEnhancements() {
  return <CustomCursor />;
}
