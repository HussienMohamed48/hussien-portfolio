import { Compass, Sparkle, Brain, Languages } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Card from "../ui/Card";

const EXPLORING = [
  { label: "Artificial Intelligence", icon: Brain },
  { label: "German Language", icon: Languages },
];

export default function Goals() {
  return (
    <section id="goals" className="relative py-28 sm:py-32 bg-surface-light/60 dark:bg-transparent">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What's Next"
          title="Where I'm headed."
          description="A clear picture of what I'm looking for right now, and what I'm curious about beyond it."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <Card className="h-full" hover={false}>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent">
                <Compass size={20} />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
                What I'm looking for
              </h3>
              <p className="mb-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                I'm currently seeking Front-End Development opportunities as
                my primary focus.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                I'm also open to entry-level Back-End and Full-Stack
                opportunities involving ASP.NET Core and C#, where I can
                contribute, gain hands-on experience, and continue growing as
                a software developer.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <Card className="h-full" hover={false}>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent">
                <Sparkle size={20} />
              </div>
              <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
                Currently exploring
              </h3>
              <ul className="flex flex-col gap-3">
                {EXPLORING.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    <item.icon size={16} className="text-primary dark:text-accent" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
