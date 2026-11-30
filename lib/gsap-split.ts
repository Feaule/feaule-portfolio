"use client";
import { gsap } from "./gsap";
import "./gsap-scroll";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText);
}

export { SplitText };
