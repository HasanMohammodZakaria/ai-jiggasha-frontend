"use client";

import { FileText, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";

import { formatFileSize } from "../../lib/format";
import { cn } from "../../lib/utils";

type FileDropzoneProps = {
  file: File | null;
  accept: string;
  hint?: string;
  disabled?: boolean;
  invalid?: boolean;
  onFileSelected: (file: File) => void;
};

/** Drag and drop plus a keyboard-reachable browse button. Validation is left to the caller. */
export function FileDropzone({
  file,
  accept,
  hint,
  disabled = false,
  invalid = false,
  onFileSelected,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const dropped = event.dataTransfer.files[0];
    if (dropped) onFileSelected(dropped);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (selected) onFileSelected(selected);
    // Lets the same file be chosen again after an error.
    event.target.value = "";
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "rounded-lg border border-dashed border-border-strong bg-field p-4 text-center transition-colors",
        dragging && "border-primary bg-accent-soft",
        invalid && "border-destructive",
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled}
        onChange={handleChange}
      />

      {file ? (
        <div className="flex items-center gap-3 text-left">
          <FileText
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-5 shrink-0 text-primary"
          />
          <div className="min-w-0 flex-1">
            <p dir="auto" className="truncate text-sm font-medium">
              {file.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(file.size)}
            </p>
          </div>
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="shrink-0 rounded-md px-2 py-2 text-sm font-medium text-primary hover:underline disabled:opacity-50"
          >
            Change
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-2 rounded-md py-4 disabled:opacity-50"
        >
          <Upload
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-6 text-muted-foreground"
          />
          <span className="text-sm font-medium">
            Drag a file here or browse
          </span>
          {hint ? (
            <span className="text-xs text-muted-foreground">{hint}</span>
          ) : null}
        </button>
      )}
    </div>
  );
}
