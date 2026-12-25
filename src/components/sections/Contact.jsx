import { Mail, Github, Linkedin, Phone, Download, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../../constants/info";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Card from "../ui/Card";
import Button from "../ui/Button";

const CHANNELS = [
  {
    label: "Email",
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: PERSONAL_INFO.phone,
    href: PERSONAL_INFO.phoneHref,
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "in/hussien-mohammed-14aa35329",
    href: PERSONAL_INFO.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "@HussienMohamed48",
    href: PERSONAL_INFO.github,
    icon: Github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk."
          description="Whether it's an opportunity, a question, or just to connect — I'd love to hear from you."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 0.1}>
              <Card
                hover
                className="group flex h-full flex-col justify-between p-0"
              >
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent">
                      <channel.icon size={20} aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                  <div>
                    <p className="mb-1 font-mono text-xs uppercase tracking-wide text-slate-500 dark:text-slate-500">
                      {channel.label}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white break-words">
                      {channel.value}
                    </p>
                  </div>
                </a>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-10 flex justify-center">
          <Button href={PERSONAL_INFO.cvUrl} icon={Download} download>
            Download CV
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
