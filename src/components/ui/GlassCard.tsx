"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  dark?: boolean;
  hover?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({
  dark = false,
  hover = true,
  children,
  className,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "rounded-2xl p-6",
        dark ? "glass-card-dark text-white" : "glass-card",
        hover && "transition-shadow hover:shadow-xl hover:shadow-primary/5",
        className
      )}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
