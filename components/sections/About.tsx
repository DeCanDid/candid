"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".word",
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="px-6 py-40 md:px-12 md:py-64">
      <h2 className="mb-10 text-sm font-medium text-muted">About</h2>
      <p className="max-w-5xl font-display text-[7vw] font-medium leading-[1.1] tracking-tight md:text-[3.6vw]">
        {site.about.split(" ").map((w, i) => (
          <span key={i} className="word inline-block pr-[0.28em]">
            {w}
          </span>
        ))}
      </p>
    </section>
  );
}
