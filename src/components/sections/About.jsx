import { GraduationCap, Code2, Sparkles, Target } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Card from "../ui/Card";

const POINTS = [
  {
    icon: GraduationCap,
    title: "Computer Science Student",
    text: "Currently studying Computer Science at MSA University, building a solid foundation across programming and software fundamentals.",
  },
  {
    icon: Code2,
    title: "Front-End Focused",
    text: "Comfortable working with React.js, JavaScript, HTML, and CSS to build responsive, modern web interfaces.",
  },
  {
    icon: Sparkles,
    title: "Back-End Development",
    text: "Completed Back-End Development training and built multiple projects using ASP.NET Core, C#, and SQL Server, with practical experience in RESTful APIs, database integration, and server-side development.",
  },
  {
    icon: Target,
    title: "Problem-Solver at Heart",
    text: "I enjoy breaking down problems methodically, and I'm always looking for the next technology or concept to learn.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="A student developer building real, working things."
          description="Here's a straightforward look at where I am today — what I know, what I'm learning, and how I approach problems."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {POINTS.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.08}>
              <Card className="h-full">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent">
                  <point.icon size={20} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {point.text}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10">
          <p className="max-w-3xl rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            I'm early in my journey and I'm honest about that — my strength is
            in front-end development, and I have working, hands-on exposure to
            back-end concepts through ASP.NET Core, C#, and SQL Server rather
            than deep production experience. What I bring is genuine interest,
            consistent learning, and a strong problem-solving mindset that I
            apply to every project I build.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
