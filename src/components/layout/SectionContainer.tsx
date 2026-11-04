import { cn } from "@/lib/utils";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "white" | "light" | "green" | "dark";
  id?: string;
  as?: "section" | "div";
}

const variants = {
  default: "bg-neutral-50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-50 transition-colors",
  white: "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 transition-colors",
  light: "bg-primary-lightest dark:bg-neutral-800/80 text-neutral-900 dark:text-neutral-50 transition-colors",
  green: "bg-primary text-white transition-colors",
  dark: "bg-primary-dark dark:bg-neutral-950 text-white transition-colors",
};

export function SectionContainer({
  children,
  className,
  variant = "default",
  id,
  as: Component = "section",
}: SectionContainerProps) {
  return (
    <Component
      id={id}
      className={cn("py-12 md:py-16 lg:py-20", variants[variant], className)}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        {children}
      </div>
    </Component>
  );
}