// components/atoms/Typography.tsx
import { cn } from "@/lib/utils";

interface TypographyProps {
  children: React.ReactNode;
  variant?: "h1" | "h2" | "h3" | "h4" | "body" | "caption";
  className?: string;
}

export default function Typography({
  children,
  variant = "body",
  className,
}: TypographyProps) {
  const variants = {
    h1: "text-4xl md:text-6xl font-bold tracking-tight",
    h2: "text-3xl md:text-4xl font-bold tracking-tight",
    h3: "text-2xl md:text-3xl font-semibold",
    h4: "text-xl md:text-2xl font-semibold",
    body: "text-base leading-relaxed",
    caption: "text-sm text-gray-600 dark:text-gray-400",
  };

  const Component = variant.startsWith("h") ? variant : "p";

  return (
    <Component className={cn(variants[variant], className)}>
      {children}
    </Component>
  );
}
