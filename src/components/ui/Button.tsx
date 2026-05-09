import React from "react";
import { cn } from "../../lib/utils";
import { motion, HTMLMotionProps } from "motion/react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const variants = {
      primary: "bg-[#C9A227] text-black hover:bg-[#D4B34A] font-bold uppercase tracking-widest",
      secondary: "bg-white text-black hover:bg-zinc-200 font-bold uppercase tracking-widest",
      outline: "border border-white/20 text-white hover:bg-white/5 font-bold uppercase tracking-widest",
      ghost: "text-zinc-400 hover:text-white uppercase tracking-wide font-medium",
    };

    const sizes = {
      sm: "px-6 py-2.5 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-sm",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center transition-all duration-200 rounded-sm",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
