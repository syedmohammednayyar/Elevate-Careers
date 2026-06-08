"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ElevateLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  light?: boolean;
  className?: string;
}

const sizes = {
  sm: { box: 32, title: "text-base" },
  md: { box: 40, title: "text-lg" },
  lg: { box: 48, title: "text-xl" },
};

export function ElevateLogo({
  size = "md",
  showText = true,
  light = false,
  className = "",
}: ElevateLogoProps) {
  const { box, title } = sizes[size];

  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`}>
      <motion.div
        className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl"
        style={{ width: box, height: box }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#22C55E]" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
        <svg
          viewBox="0 0 40 40"
          className="relative z-10 h-[58%] w-[58%]"
          fill="none"
          aria-hidden
        >
          <motion.path
            d="M20 32 L20 10 M20 10 L12 18 M20 10 L28 18"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
          <motion.circle
            cx="20"
            cy="8"
            r="3"
            fill="white"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          />
        </svg>
      </motion.div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-bold tracking-tight ${title} ${
              light ? "text-white group-hover:text-accent" : "text-secondary group-hover:text-primary"
            } transition-colors`}
          >
            Elevate
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-widest sm:text-xs ${
              light ? "text-slate-400" : "text-muted"
            }`}
          >
            Careers
          </span>
        </div>
      )}
    </Link>
  );
}
