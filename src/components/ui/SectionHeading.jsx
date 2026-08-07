import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 mb-14 max-w-2xl ${alignment}`}>
      <Reveal>
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-primary dark:text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-accent" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
