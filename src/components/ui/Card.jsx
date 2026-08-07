import { motion } from "framer-motion";

export default function Card({ children, className = "", hover = true, ...rest }) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -6,
              borderColor: "var(--color-primary)",
              transition: { duration: 0.3, ease: "easeOut" },
            }
          : undefined
      }
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-white/[0.03] backdrop-blur-sm p-6 sm:p-7 transition-colors duration-300 ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
