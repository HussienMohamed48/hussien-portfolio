import { motion } from "framer-motion";
import { SKILL_GROUPS } from "../../data/skills";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Card from "../ui/Card";
import { staggerContainer, fadeUp } from "../../animations/variants";

const LEVEL_WIDTH = {
  Learning: "35%",
  Comfortable: "70%",
  Strong: "92%",
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-32 bg-surface-light/60 dark:bg-transparent">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with."
          description="A grounded view of my toolkit — grouped by where I use it, not inflated by buzzwords."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 0.1}>
              <Card className="h-full" hover={false}>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-500">
                    {group.description}
                  </p>
                </div>

                <motion.ul
                  variants={staggerContainer(0.08)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="flex flex-col gap-4"
                >
                  {group.skills.map((skill) => (
                    <motion.li key={skill.name} variants={fadeUp}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-500">
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: LEVEL_WIDTH[skill.level] }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
