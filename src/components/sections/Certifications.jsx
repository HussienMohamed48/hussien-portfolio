import { Cloud, GraduationCap, Landmark, BadgeCheck } from "lucide-react";
import { CERTIFICATIONS } from "../../data/certifications";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Card from "../ui/Card";

const ICONS = { Cloud, GraduationCap, Landmark };

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Learning, formalized."
          description="Programs and courses that have shaped my technical and personal growth."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = ICONS[cert.icon];
            return (
              <Reveal key={cert.id} delay={i * 0.1}>
                <Card className="flex flex-col items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-500">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-emerald-500">
                    <BadgeCheck size={13} />
                    Certified
                  </span>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
