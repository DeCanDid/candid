import { skillGroups } from "@/lib/site";

const all = skillGroups.flatMap((g) => g.items);

function Row({ reverse }: { reverse?: boolean }) {
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className={`marquee ${reverse ? "rev" : ""}`}>
        {[...all, ...all, ...all, ...all].map((s, i) => (
          <span key={i} className="px-6 font-display text-5xl font-semibold tracking-tighter md:text-8xl">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-32 md:py-48">
      <h2 className="mb-12 px-6 text-sm font-medium text-muted md:px-12">What I work with</h2>
      <div className="space-y-4 text-fg/90">
        <Row />
        <Row reverse />
      </div>
      <div className="mt-20 grid gap-10 px-6 md:grid-cols-3 md:px-12">
        {skillGroups.map((g) => (
          <div key={g.name}>
            <h3 className="mb-3 font-display text-xl font-semibold">{g.name}</h3>
            <p className="text-muted">{g.items.join(", ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
