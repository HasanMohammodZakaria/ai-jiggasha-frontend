import { ThemeToggle } from "../../components/layout/theme-toggle";
import { Button } from "../../components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-card-foreground">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold">Jiggasha</h1>
            <p className="mt-1 text-muted-foreground">
              Foundation preview: tokens, theme and fonts.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <p lang="bn" dir="auto" className="study-text mt-4">
          জিজ্ঞাসা: আপনার নোট থেকেই উত্তর, পৃষ্ঠার উৎসসহ।
        </p>
        <p className="mt-2 text-sm text-subtle-foreground">
          Muted hint text, for non-essential captions only.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-md bg-accent-soft px-2 py-1 text-primary">
            Accent
          </span>
          <span className="text-success">Success</span>
          <span className="text-warning">Warning</span>
          <span className="text-destructive">Error</span>
        </div>
      </div>
    </main>
  );
}
