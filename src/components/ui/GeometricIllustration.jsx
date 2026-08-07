import { useMemo, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

// A constellation of nodes connected by lines — represents the way
// front-end and back-end pieces link together into one system.
// Signature visual motif for the site, echoed subtly elsewhere.

const NODES = [
  { id: "a", x: 210, y: 60, r: 7, tone: "primary" },
  { id: "b", x: 340, y: 120, r: 5, tone: "accent" },
  { id: "c", x: 120, y: 170, r: 6, tone: "accent" },
  { id: "d", x: 260, y: 230, r: 9, tone: "primary" },
  { id: "e", x: 60, y: 300, r: 5, tone: "accent" },
  { id: "f", x: 370, y: 300, r: 6, tone: "primary" },
  { id: "g", x: 200, y: 360, r: 5, tone: "accent" },
  { id: "h", x: 300, y: 400, r: 4, tone: "accent" },
];

const LINKS = [
  ["a", "b"],
  ["a", "c"],
  ["a", "d"],
  ["b", "d"],
  ["c", "d"],
  ["c", "e"],
  ["d", "f"],
  ["d", "g"],
  ["e", "g"],
  ["f", "h"],
  ["g", "h"],
];

const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));

export default function GeometricIllustration() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const mvX = useMotionValue(0.5);
  const mvY = useMotionValue(0.5);
  const springX = useSpring(mvX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mvY, { stiffness: 60, damping: 20 });

  const rotateY = useTransform(springX, [0, 1], [-8, 8]);
  const rotateX = useTransform(springY, [0, 1], [8, -8]);

  function handleMouseMove(e) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mvX.set((e.clientX - rect.left) / rect.width);
    mvY.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mvX.set(0.5);
    mvY.set(0.5);
  }

  const linkPaths = useMemo(
    () =>
      LINKS.map(([from, to], i) => {
        const a = nodeMap[from];
        const b = nodeMap[to];
        return { key: `${from}-${to}-${i}`, a, b };
      }),
    []
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto aspect-square w-full max-w-[420px] select-none"
      style={{ perspective: 900 }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-primary/25 via-accent/10 to-transparent blur-3xl" />

      <motion.div style={{ rotateX, rotateY }} className="h-full w-full">
        <svg
          viewBox="0 0 420 420"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          {/* Outer rotating ring */}
          <motion.circle
            cx="210"
            cy="210"
            r="195"
            stroke="url(#ring-gradient)"
            strokeWidth="1"
            strokeDasharray="2 10"
            animate={prefersReducedMotion ? {} : { rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "210px 210px" }}
          />
          <motion.circle
            cx="210"
            cy="210"
            r="150"
            stroke="url(#ring-gradient)"
            strokeWidth="1"
            strokeOpacity="0.35"
            animate={prefersReducedMotion ? {} : { rotate: -360 }}
            transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "210px 210px" }}
          />

          {/* Connections */}
          {linkPaths.map(({ key, a, b }, i) => (
            <motion.line
              key={key}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="url(#line-gradient)"
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.55 }}
              transition={{ duration: 1, delay: 0.6 + i * 0.08, ease: "easeOut" }}
            />
          ))}

          {/* Nodes */}
          {NODES.map((node, i) => (
            <g key={node.id}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.r + 9}
                fill={node.tone === "primary" ? "#2563EB" : "#38BDF8"}
                opacity={0.12}
                animate={prefersReducedMotion ? {} : { scale: [1, 1.5, 1] }}
                transition={{
                  duration: 3 + (i % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
              />
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={node.tone === "primary" ? "#2563EB" : "#38BDF8"}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  y: prefersReducedMotion ? 0 : [0, -6, 0],
                }}
                transition={{
                  scale: { duration: 0.5, delay: 0.2 + i * 0.06 },
                  opacity: { duration: 0.5, delay: 0.2 + i * 0.06 },
                  y: {
                    duration: 4 + (i % 3),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2,
                  },
                }}
              />
            </g>
          ))}

          <defs>
            <linearGradient id="line-gradient" x1="0" y1="0" x2="420" y2="420">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="ring-gradient" x1="0" y1="0" x2="420" y2="420">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
}
