import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "green" | "warm";
  className?: string;
}

const variants = {
  default: "bg-neutral-200 text-neutral-700",
  green: "bg-primary-lightest text-primary-dark",
  warm: "bg-accent-warm text-neutral-900",
};

export function Badge({ children, variant = "green", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
