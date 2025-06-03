// components/atoms/Badge.tsx
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-accent-blue text-white",
    secondary: "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100",
    outline:
      "border border-gray-200 text-gray-900 dark:border-gray-700 dark:text-gray-100",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
