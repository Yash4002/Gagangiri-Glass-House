"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "glass" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

export default function Button({
  href,
  variant = "primary",
  size = "md",
  withArrow = false,
  children,
  className,
  external = false,
  ...props
}: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-300 select-none overflow-hidden group";

  const sizeStyles = {
    sm: "text-xs px-4 py-2.5 gap-2 tracking-wider",
    md: "text-xs md:text-sm px-6 py-3.5 gap-2.5 tracking-widest",
    lg: "text-sm md:text-base px-8 py-4 gap-3 tracking-widest",
  };

  const variantStyles = {
    primary: "bg-[#c5a880] hover:bg-[#dfc8a8] text-[#090a0c] font-semibold shadow-lg shadow-[#c5a880]/10",
    secondary: "bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/15",
    glass: "bg-white/[0.04] hover:bg-white/[0.08] text-[#f5f6f8] border border-white/10 hover:border-[#c5a880]/40 backdrop-blur-lg",
    outline: "bg-transparent text-white border border-[#c5a880]/50 hover:border-[#c5a880] hover:bg-[#c5a880]/10",
    text: "bg-transparent text-[#dfc8a8] hover:text-white p-0 underline-offset-8 hover:underline",
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {withArrow && (
        <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  const combinedClass = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {content}
    </button>
  );
}
