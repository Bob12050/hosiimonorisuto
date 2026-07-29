import type { ReactNode } from "react";

type BadgeTone = "neutral" | "green" | "amber" | "rose" | "blue";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-[#eee8df] text-[#62584d]",
  green: "bg-[#e2eee5] text-[#3f684c]",
  amber: "bg-[#f8eacb] text-[#7a5b18]",
  rose: "bg-[#f5dfd8] text-[#944d38]",
  blue: "bg-[#e0ecee] text-[#41656a]",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
}

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
