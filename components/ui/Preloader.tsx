"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { intro } from "@/lib/scroll";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    html.classList.add("loading");
    const counter = { n: 0 };
    const finish = () => {
      html.classList.remove("loading");
      intro.done = true;
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    };
    const tl = gsap.timeline();
    tl.to(counter, {
      n: 100,
      duration: reduced ? 0.2 : 1.7,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(counter.n));
      },
    }).to(root.current, { yPercent: -100, duration: reduced ? 0.01 : 1, ease: "expo.inOut", onStart: () => {
      window.setTimeout(() => {
        intro.done = true;
        window.dispatchEvent(new Event("intro:done"));
      }, reduced ? 0 : 450);
    }, onComplete: finish });
    return () => {
      tl.kill();
      html.classList.remove("loading");
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[90] flex items-end justify-between bg-bg p-6 md:p-12" aria-hidden="true">
      <span className="font-display text-2xl tracking-tight">CanDid</span>
      <span className="font-display text-[22vw] leading-[0.8] tabular-nums md:text-[14vw]">
        <span ref={num}>0</span>
      </span>
    </div>
  );
}
