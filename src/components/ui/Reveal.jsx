import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../../animations/variants";

export default function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
  variants = fadeUp,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      custom={delay}
      variants={variants}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
