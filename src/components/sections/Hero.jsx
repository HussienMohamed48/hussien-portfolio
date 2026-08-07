import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { PERSONAL_INFO } from "../../constants/info";
import Button from "../ui/Button";
import GeometricIllustration from "../ui/GeometricIllustration";
import { staggerContainer, fadeUp } from "../../animations/variants";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Background texture */}
      <div className="dot-grid absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-white/[0.03] px-4 py-1.5 font-mono text-xs tracking-wide text-slate-600 dark:text-slate-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to Front-End opportunities
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-slate-900 dark:text-white"
          >
            {PERSONAL_INFO.name}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-sm sm:text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"
          >
            {PERSONAL_INFO.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-x-3">
                {i > 0 && <span className="text-slate-500 dark:text-slate-500">/</span>}
                <span>{role}</span>
              </span>
            ))}
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400"
          >
            {PERSONAL_INFO.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects" icon={ArrowRight} onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}>
              View Projects
            </Button>
            <Button href={PERSONAL_INFO.cvUrl} variant="outline" icon={Download} download>
              Download CV
            </Button>
            <Button
              href="#contact"
              variant="ghost"
              icon={Mail}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact Me
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="order-first lg:order-last"
        >
          <GeometricIllustration />
        </motion.div>
      </div>
    </section>
  );
}
