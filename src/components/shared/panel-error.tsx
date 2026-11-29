import { CircleAlert, RotateCw } from "lucide-react";

import { Button } from "../ui/button";

type PanelErrorProps = {
  message: string;
  onRetry?: () => void;
};

/** Compact error block for use inside panels (the full-page ErrorState is too large here). */
export function PanelError({ message, onRetry }: PanelErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-lg border border-border bg-surface px-4 py-6 text-center"
    >
      <CircleAlert
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-5 text-destructive"
      />
      <p className="text-sm text-muted-foreground">{message}</p>
      {onRetry ? (
        <Button type="button" variant="outline" size="sm" onClick={onRetry}>
          <RotateCw aria-hidden="true" strokeWidth={1.75} className="size-4" />
          Try again
        </Button>
      ) : null}
    </div>
  );
}
