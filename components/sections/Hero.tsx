"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { intro } from "@/lib/scroll";
import { site } from "@/lib/site";
import Magnetic from "@/components/ui/Magnetic";

function Chars({ text }: { text: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
      {text.split("").map((c, i) => (
        <span key={i} className="char inline-block will-change-transform">
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </span>
  );
}

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ paused: true });
      tl.from(".char", { yPercent: 115, rotate: 7, stagger: 0.05, duration: 1.3, ease: "expo.out" }).from(
        ".hero-fade",
        { y: 24, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out" },
        "-=0.7",
      );
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(".hero-content", {
          yPercent: -14,
          opacity: 0.1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      }
      const start = () => tl.play();
      if (intro.done) start();
      else window.addEventListener("intro:done", start, { once: true });
      return () => window.removeEventListener("intro:done", start);
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative flex min-h-svh flex-col justify-end px-6 pb-12 pt-32 md:px-12 md:pb-16">
      <div className="hero-content">
      <h1 aria-label={`${site.name}, ${site.title}`} className="font-display font-semibold leading-[0.85] tracking-tighter">
        <span className="block text-[26vw] md:text-[17vw]">
          <Chars text={site.name} />
        </span>
        <span className="mt-3 block text-[9vw] font-medium tracking-tight md:text-[4.6vw]">
          <Chars text={site.title} />
        </span>
      </h1>
      <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <p className="hero-fade max-w-md text-lg text-muted">
          Hire CanDid, a JavaScript and MERN-stack web developer in Nigeria, for fast, animated websites and full-stack apps built with React, Next.js and Node.js
        </p>
        <div className="hero-fade flex gap-4">
          <Magnetic>
            <a href="#work" className="inline-block rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg">
              See my work
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="inline-block rounded-full border border-line px-7 py-3.5 text-sm font-medium">
              Get in touch
            </a>
          </Magnetic>
        </div>
      </div>
      </div>
    </section>
  );
}
