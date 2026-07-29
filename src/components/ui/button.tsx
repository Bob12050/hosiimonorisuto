import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#b85f45] text-white shadow-sm hover:bg-[#9f4d36] focus-visible:outline-[#b85f45]",
  secondary:
    "border border-[#d9cfc1] bg-white text-[#403830] shadow-sm hover:border-[#b85f45] hover:text-[#9f4d36] focus-visible:outline-[#b85f45]",
  ghost:
    "text-[#62584d] hover:bg-[#f1e9dd] hover:text-[#403830] focus-visible:outline-[#b85f45]",
  danger:
    "border border-[#e7c6bd] bg-white text-[#a34731] hover:bg-[#fff3ef] focus-visible:outline-[#a34731]",
};

export function buttonClassName(
  variant: ButtonVariant = "primary",
  fullWidth = false,
  className = "",
): string {
  return [
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
    variantClasses[variant],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={buttonClassName(variant, fullWidth, className)}
    >
      {children}
    </Link>
  );
}
