import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

type InlineAlertProps = {
  variant?: "error" | "info" | "success";
  children: ReactNode;
  className?: string;
};

const VARIANT_STYLES = {
  error: "border-destructive/40 bg-destructive/10 text-foreground",
  info: "border-border-strong bg-accent-soft text-foreground",
  success: "border-success/40 bg-success/10 text-foreground",
} as const;

const VARIANT_ICONS = {
  error: AlertCircle,
  info: Info,
  success: CheckCircle2,
} as const;

const VARIANT_ICON_COLORS = {
  error: "text-destructive",
  info: "text-primary",
  success: "text-success",
} as const;

/** Status is carried by the icon and the text, never by colour alone. */
export function InlineAlert({ variant = "info", children, className }: InlineAlertProps) {
  const Icon = VARIANT_ICONS[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-sm",
        VARIANT_STYLES[variant],
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1.75}
        className={cn("mt-0.5 size-4 shrink-0", VARIANT_ICON_COLORS[variant])}
      />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
