import { motion, useReducedMotion } from "framer-motion";

export default function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg-dark"
    >
      <div className="relative flex items-center justify-center">
        <svg width="86" height="86" viewBox="0 0 86 86" fill="none">
          <motion.circle
            cx="43"
            cy="43"
            r="36"
            stroke="#1e293b"
            strokeWidth="3"
            fill="none"
          />
          <motion.circle
            cx="43"
            cy="43"
            r="36"
            stroke="url(#loader-gradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1, rotate: 270 }}
            transition={{
              duration: 1.4,
              ease: "easeInOut",
              repeat: prefersReducedMotion ? 0 : Infinity,
            }}
            style={{ transformOrigin: "43px 43px" }}
          />
          <defs>
            <linearGradient id="loader-gradient" x1="0" y1="0" x2="86" y2="86">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute font-mono text-xs text-slate-500">HM</span>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-6 font-mono text-xs tracking-[0.3em] uppercase text-slate-500"
      >
        Loading portfolio
      </motion.p>
    </motion.div>
  );
}
