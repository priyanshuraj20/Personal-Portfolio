import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "disabled";
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  href,
  external = false,
  children,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-[10px] font-mono tracking-wider uppercase rounded-md transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-zinc-700/50 cursor-pointer";
  
  const variants = {
    primary: "bg-zinc-100 text-zinc-950 hover:bg-white hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] font-bold",
    // Premium frosted glass secondary buttons
    secondary: "bg-white/5 backdrop-blur-md text-zinc-300 hover:text-white border border-white/8 hover:border-white/20 hover:bg-white/10",
    ghost: "bg-transparent text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900/30",
    disabled: "bg-zinc-950/40 text-zinc-600 border border-zinc-900 cursor-not-allowed"
  };

  const finalVariant = disabled ? "disabled" : variant;
  const classes = `${baseStyle} ${variants[finalVariant]} ${className}`;

  if (href && !disabled) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      disabled={disabled || variant === "disabled"}
      {...props}
    >
      {children}
    </button>
  );
};
