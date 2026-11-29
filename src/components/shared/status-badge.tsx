import {
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  type LucideIcon,
} from "lucide-react";

import { cn } from "../../lib/utils";
import type { DocumentStatus } from "../../types/document";
import { Badge } from "../ui/badge";

const STATUS_META: Record<
  DocumentStatus,
  { label: string; icon: LucideIcon; className: string }
> = {
  PROCESSING: {
    label: "Processing",
    icon: LoaderCircle,
    className: "border-warning/40 text-warning",
  },
  READY: {
    label: "Ready",
    icon: CircleCheck,
    className: "border-success/40 text-success",
  },
  FAILED: {
    label: "Failed",
    icon: CircleAlert,
    className: "border-destructive/40 text-destructive",
  },
};

/** Status is always icon plus text, never colour alone. */
export function StatusBadge({ status }: { status: DocumentStatus }) {
  const { label, icon: Icon, className } = STATUS_META[status];

  return (
    <Badge variant="outline" className={className}>
      <Icon
        aria-hidden="true"
        strokeWidth={1.75}
        className={cn(status === "PROCESSING" && "animate-spin")}
      />
      {label}
    </Badge>
  );
}
