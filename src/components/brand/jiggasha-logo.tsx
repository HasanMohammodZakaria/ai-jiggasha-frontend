import { cn } from "../../lib/utils";

type LogoSize = "sm" | "md" | "lg";

const MARK_SIZE: Record<LogoSize, string> = {
  sm: "size-4",
  md: "size-7",
  lg: "size-10",
};

const WORDMARK_SIZE: Record<LogoSize, string> = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
};

const SUBTITLE_SIZE: Record<LogoSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

const LOCKUP_GAP: Record<LogoSize, string> = {
  sm: "gap-2",
  md: "gap-2.5",
  lg: "gap-3",
};

type BrandMarkProps = {
  size?: LogoSize;
  /** Set when the mark is the only thing that names the brand. Otherwise it is decorative. */
  labelled?: boolean;
  className?: string;
};

/**
 * An open book (notes and pages) whose pages meet in one spine that ends in a dot:
 * the single point of a question and the one answer drawn from the pages.
 * Stroke uses currentColor and the dot uses the primary token, so both themes work.
 */
export function BrandMark({
  size = "md",
  labelled = false,
  className,
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("shrink-0 text-foreground", MARK_SIZE[size], className)}
      role={labelled ? "img" : undefined}
      aria-label={labelled ? "Jiggasha" : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      <g
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 9C10.2 7.8 7.6 7.2 4 7.4V18C7.6 17.8 10.2 18.4 12 19.6C13.8 18.4 16.4 17.8 20 18V7.4C16.4 7.2 13.8 7.8 12 9Z" />
        <path d="M12 9V19.6" />
      </g>
      <circle cx="12" cy="3.9" r="1.5" className="fill-primary" />
    </svg>
  );
}

type JiggashaLogoProps = {
  /** "mark" is the symbol only (small spaces). "lockup" is the symbol plus the wordmark. */
  variant?: "mark" | "lockup";
  size?: LogoSize;
  /** Shows the Bangla name next to the wordmark from the md breakpoint up. Lockup only. */
  showSubtitle?: boolean;
  className?: string;
};

export function JiggashaLogo({
  variant = "lockup",
  size = "md",
  showSubtitle = false,
  className,
}: JiggashaLogoProps) {
  if (variant === "mark") {
    return <BrandMark size={size} labelled className={className} />;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center text-foreground",
        LOCKUP_GAP[size],
        className,
      )}
    >
      <BrandMark size={size} />
      <span className="flex items-baseline gap-2">
        <span
          className={cn("font-semibold tracking-tight", WORDMARK_SIZE[size])}
        >
          Jiggasha
        </span>
        {showSubtitle ? (
          <span
            lang="bn"
            className={cn(
              "hidden text-muted-foreground md:inline",
              SUBTITLE_SIZE[size],
            )}
          >
            jiggasha
          </span>
        ) : null}
      </span>
    </span>
  );
}
