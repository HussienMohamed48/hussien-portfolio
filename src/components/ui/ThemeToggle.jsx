import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="relative flex h-9 w-16 items-center rounded-full border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 px-1 transition-colors"
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-slate-950 shadow-md"
        style={{ marginLeft: isDark ? "auto" : 0 }}
      >
        {isDark ? (
          <Moon size={14} className="text-accent" />
        ) : (
          <Sun size={14} className="text-primary" />
        )}
      </motion.span>
    </button>
  );
}
