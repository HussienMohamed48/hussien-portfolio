import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop =
    useMediaQuery("(min-width: 1024px) and (pointer: fine)") &&
    !prefersReducedMotion;
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 28, stiffness: 400, mass: 0.4 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const activeRef = useRef(isDesktop);
  activeRef.current = isDesktop;

  useEffect(() => {
    if (!isDesktop) {
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }
    document.documentElement.classList.add("custom-cursor-active");

    function handleMove(e) {
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
      if (!isVisible) setIsVisible(true);
    }

    function handleOver(e) {
      const interactive = e.target.closest(
        "a, button, [role='button'], input, textarea"
      );
      setIsHovering(Boolean(interactive));
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [isDesktop, cursorX, cursorY, isVisible]);

  if (!isDesktop) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full mix-blend-difference"
      style={{
        x,
        y,
        opacity: isVisible ? 1 : 0,
      }}
      animate={{
        width: isHovering ? 44 : 24,
        height: isHovering ? 44 : 24,
        backgroundColor: "#ffffff",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    />
  );
}
