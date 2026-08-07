import { motion } from "framer-motion";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-white shadow-[0_8px_30px_-8px_rgba(37,99,235,0.55)] hover:bg-primary-light",
  outline:
    "border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white hover:border-primary dark:hover:border-accent bg-transparent",
  ghost:
    "text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-accent bg-transparent",
};

export default function Button({
  as = "a",
  href,
  onClick,
  children,
  icon: Icon,
  iconPosition = "right",
  variant = "primary",
  className = "",
  ...rest
}) {
  const Tag = motion[as] ?? motion.button;
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer select-none";

  return (
    <Tag
      href={href}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {Icon && iconPosition === "left" && <Icon size={16} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={16} />}
    </Tag>
  );
}
