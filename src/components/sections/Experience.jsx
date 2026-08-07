import { Building2, CalendarCheck2 } from "lucide-react";
import { EXPERIENCE } from "../../data/experience";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const ICONS = { Building2, CalendarCheck2 };

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-32 bg-surface-light/60 dark:bg-transparent">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've spent my time."
          description="A short but meaningful track record of real-world involvement, on top of my studies."
        />

        <div className="relative ml-3 max-w-2xl border-l border-slate-200 dark:border-slate-800 pl-8 sm:pl-10">
          {EXPERIENCE.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={i * 0.12} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[41px] sm:-left-[49px] flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-dark text-primary dark:text-accent">
                  <Icon size={15} />
                </span>
                <span className="mb-1 inline-block font-mono text-xs uppercase tracking-wide text-primary dark:text-accent">
                  {item.period}
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mb-2 text-sm font-medium text-slate-500 dark:text-slate-500">
                  {item.organization}
                </p>
                <p className="max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
