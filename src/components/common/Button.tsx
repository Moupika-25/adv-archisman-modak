import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  to?: string;
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  className,
  children,
  to,
  ...props
}: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center rounded-md px-8 py-4 text-sm uppercase tracking-[0.15em] transition-all duration-300",
    variant === "primary"
      ? "bg-[#B38B42] text-white hover:-translate-y-1 hover:shadow-xl"
      : "border border-[#B38B42] text-[#B38B42] hover:bg-[#B38B42] hover:text-white hover:-translate-y-1",
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button {...props} className={classes}>
      {children}
    </button>
  );
}