import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { roleTheme } from "../lib/nav";

const sizeClasses = {
  sm: "text-xs px-3.5 py-2 gap-1.5",
  md: "text-sm px-5 py-2.5 gap-2",
  lg: "text-sm px-6 py-3.5 gap-2",
};

/**
 * Shared CTA used across the app. Variants: primary, secondary, ghost, outline, danger.
 * Pass `role="patient" | "doctor" | "admin"` to pick up that role's gradient for the
 * `primary` variant automatically; otherwise it falls back to the teal/blue default.
 * Renders a <Link> when `to` is passed, an <a> when `href` is passed, else a <button>.
 */
const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    role,
    icon: Icon,
    iconRight: IconRight,
    fullWidth = false,
    className = "",
    children,
    to,
    href,
    disabled,
    ...props
  },
  ref
) {
  const theme = role ? roleTheme[role] : null;
  const gradient = theme ? theme.gradient : "from-teal-500 to-blue-600";
  const roleShadow = {
    patient: "shadow-lg shadow-teal-600/25 hover:shadow-teal-600/35",
    doctor: "shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35",
    admin: "shadow-lg shadow-violet-700/25 hover:shadow-violet-700/35",
  }[role] || "shadow-lg shadow-teal-600/25 hover:shadow-teal-600/35";

  const variantClasses = {
    primary: `text-white bg-gradient-to-r ${gradient} ${roleShadow}`,
    secondary: "text-ink bg-slate-100 hover:bg-slate-200",
    outline: "text-slate-600 bg-white border border-slate-200 hover:border-slate-300 dark:bg-transparent dark:text-slate-200 dark:border-slate-700 dark:hover:border-slate-600",
    ghost: "text-slate-500 hover:text-ink hover:bg-slate-100 dark:hover:bg-white/5 dark:hover:text-white",
    danger: "text-rose-600 border border-rose-200 hover:bg-rose-50",
  }[variant];

  const classes = [
    "inline-flex items-center justify-center rounded-full font-semibold transition-colors",
    sizeClasses[size],
    variantClasses,
    fullWidth ? "w-full" : "",
    disabled ? "opacity-50 pointer-events-none" : "",
    className,
  ].filter(Boolean).join(" ");

  const content = (
    <>
      {Icon && <Icon size={size === "lg" ? 16 : 15} />}
      {children}
      {IconRight && <IconRight size={size === "lg" ? 16 : 15} />}
    </>
  );

  const motionProps = {
    whileTap: disabled ? undefined : { scale: 0.97 },
    whileHover: disabled ? undefined : { y: -1 },
    transition: { type: "spring", stiffness: 500, damping: 30 },
  };

  if (to) {
    return (
      <motion.div className="inline-block" {...motionProps}>
        <Link ref={ref} to={to} className={classes} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a ref={ref} href={href} className={classes} {...motionProps} {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button ref={ref} className={classes} disabled={disabled} {...motionProps} {...props}>
      {content}
    </motion.button>
  );
});

export default Button;
