import { cn } from "../lib/cn";

type Variant = "default" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

const variants: Record<Variant, string> = {
  default: "bg-elevated/60 backdrop-blur-md backdrop-saturate-200 border border-border text-silver",
  success: "bg-green-50/70 backdrop-blur-md border border-green-200 text-green-700",
  warning: "bg-amber-50/70 backdrop-blur-md border border-amber-200 text-amber-700",
  danger: "bg-red-50/70 backdrop-blur-md border border-red-200 text-red-700",
  info: "bg-blue-50/70 backdrop-blur-md border border-blue-200 text-blue-700",
};

export function Badge({ variant = "default", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
