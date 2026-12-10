import { site } from "@/lib/site";
import Magnetic from "@/components/ui/Magnetic";

export default function Contact() {
  const socials = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "WhatsApp", href: site.links.whatsapp },
    { label: "X", href: site.links.x },
  ].filter((s) => s.href);

  let date = new Date().getFullYear()
  return (
    <footer id="contact" className="px-6 pb-10 pt-32 md:px-12 md:pt-48">
      <h2 className="mb-12 max-w-4xl font-display text-6xl font-semibold leading-[0.95] tracking-tighter md:text-[8vw]">
        Have a project in mind?
      </h2>
      <Magnetic strength={0.15}>
        <a
          href={`mailto:${site.email}`}
          className="inline-block break-all font-display text-3xl font-medium underline decoration-accent decoration-2 underline-offset-8 md:text-6xl"
        >
          {site.email}
        </a>
      </Magnetic>
      <div className="mt-24 flex flex-col justify-between gap-6 border-t border-line pt-8 text-sm md:flex-row">
        <ul className="flex flex-wrap gap-6">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-muted">© {date} {site.name}. Designed and built by me.</p>
      </div>
    </footer>
  );
}
