"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  tag?: string;
  number?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function SectionHeading({
  tag,
  number,
  title,
  highlight,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isRight = align === "right";

  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        isCenter && "text-center mx-auto max-w-3xl",
        isRight && "text-right ml-auto max-w-3xl",
        !isCenter && !isRight && "max-w-3xl",
        className
      )}
    >
      {/* Tag / Number Indicator */}
      {(tag || number) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className={cn(
            "flex items-center gap-3 mb-4 text-xs font-semibold tracking-[0.25em] uppercase text-[#c5a880]",
            isCenter && "justify-center",
            isRight && "justify-end"
          )}
        >
          {number && <span className="font-mono text-[#c5a880]/80">{number}</span>}
          {number && tag && <span className="w-1 h-1 rounded-full bg-[#c5a880]/60" />}
          {tag && <span>{tag}</span>}
          <div className="h-[1px] w-8 bg-[#c5a880]/40" />
        </motion.div>
      )}

      {/* Main Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white leading-[1.15]"
      >
        {title}{" "}
        {highlight && (
          <span className="font-normal italic text-[#dfc8a8]">{highlight}</span>
        )}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-[#9ea3ae] font-light leading-relaxed max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
