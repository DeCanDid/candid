"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects, type Project } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

function Row({ p }: { p: Project }) {
  const inner = (
    <>
      <h3 className="font-display text-4xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-4 md:col-span-6 md:text-6xl">
        {p.title}
      </h3>
      <p className="max-w-md text-muted md:col-span-4">{p.description}</p>
      <ul className="flex flex-wrap gap-2 text-sm md:col-span-2 md:justify-end">
        {p.stack.map((s) => (
          <li key={s} className="rounded-full border border-line px-3 py-1">
            {s}
          </li>
        ))}
      </ul>
    </>
  );
  const cls = "relative z-10 grid gap-5 px-2 py-10 md:grid-cols-12 md:items-baseline md:py-14";
  return (
    <li className="project group relative isolate">
      <span className="rule absolute inset-x-0 top-0 h-px origin-left bg-line" />
      <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-accent/10 transition-transform duration-500 ease-out group-hover:scale-x-100" />
      {p.url ? (
        <a href={p.url} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${p.title} (opens in a new tab)`}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".rule").forEach((el) => {
        gsap.from(el, { scaleX: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className="px-6 py-32 md:px-12 md:py-48">
      <h2 className="mb-16 font-display text-6xl font-semibold tracking-tighter md:text-[9vw] md:leading-[0.9]">Selected work</h2>
      <ul>
        {projects.map((p) => (
          <Row key={p.title} p={p} />
        ))}
        <li className="relative h-px">
          <span className="rule absolute inset-x-0 top-0 h-px origin-left bg-line" />
        </li>
      </ul>
    </section>
  );
}
