import { FileText, FolderOpen } from "lucide-react";

function CitationMark({ n }: { n: number }) {
  return (
    <span className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border-strong bg-accent-soft px-1.5 align-baseline text-xs font-medium text-primary">
      {n}
    </span>
  );
}

function Question({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <p
        dir="auto"
        className="max-w-[90%] rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm"
      >
        {text}
      </p>
    </div>
  );
}

/** Static preview of the dashboard built from the same tokens as the real thing. */
export function WorkspacePreview() {
  return (
    <div
      role="group"
      aria-label="Example of the Jiggasha study workspace"
      className="overflow-hidden rounded-2xl border border-border bg-canvas text-left"
    >
      <div className="grid md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[11rem_minmax(0,1fr)_14rem]">
        <aside className="hidden space-y-3 border-r border-border bg-sidebar p-3 md:block">
          <p className="flex items-center gap-2 text-xs font-medium">
            <FolderOpen
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4"
            />
            Biology
          </p>
          <ul className="space-y-1.5 text-xs">
            <li className="flex items-center gap-2 rounded-md border border-primary bg-accent-soft p-2">
              <FileText
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span className="truncate">Photosynthesis notes</span>
            </li>
            <li className="flex items-center gap-2 rounded-md border border-border bg-surface p-2">
              <FileText
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span className="truncate">Cell biology</span>
            </li>
          </ul>
        </aside>

        <div className="min-w-0 space-y-4 p-4">
          <Question text="Where does the Calvin cycle take place?" />
          <p className="study-text text-sm">
            In the stroma of the chloroplast <CitationMark n={1} />
          </p>
          <div className="border-t border-border" />
          <Question text="ক্যালভিন চক্র কোথায় ঘটে?" />
          <p dir="auto" className="study-text text-sm">
            ক্যালভিন চক্র ক্লোরোপ্লাস্টের স্ট্রোমায় ঘটে <CitationMark n={1} />
          </p>
        </div>

        <aside className="space-y-2 border-t border-border bg-sidebar p-3 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l">
          <p className="text-xs font-medium">Sources</p>
          <div className="space-y-2 rounded-lg border border-primary bg-accent-soft p-3">
            <p className="text-xs font-medium">Photosynthesis notes</p>
            <p className="text-xs text-muted-foreground">Page 1</p>
            <p className="study-text rounded-md border border-border bg-field px-2 py-1.5 text-xs">
              The Calvin cycle, also called the light-independent reactions,
              takes place in the stroma.
            </p>
            <p className="text-xs text-muted-foreground">Match 68%</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
