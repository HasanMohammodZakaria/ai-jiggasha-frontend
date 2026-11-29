import { AlertCircle } from "lucide-react";

import { Button } from "../ui/button";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorState({ title = "Something went wrong", message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
      <AlertCircle aria-hidden="true" strokeWidth={1.75} className="size-8 text-destructive" />
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="measure text-sm text-muted-foreground">{message}</p>
      {onRetry ? (
        <Button type="button" variant="outline" onClick={onRetry} className="h-10 px-4">
          Try again
        </Button>
      ) : null}
    </div>
  );
}
