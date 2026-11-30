import {
  BookMarked,
  ClipboardCheck,
  FileText,
  Folder,
  Layers,
  SearchX,
  Upload,
} from "lucide-react";

import { StatusBadge } from "../../../components/shared/status-badge";
import { cn } from "../../../lib/utils";

const LETTERS = ["A", "B", "C", "D"] as const;

export function CitationPill({ n }: { n: number }) {
  return (
    <span className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border-strong bg-accent-soft px-1.5 align-baseline text-xs font-medium text-primary">
      {n}
    </span>
  );
}

export function UserBubble({ children }: { children: string }) {
  return (
    <div className="flex justify-end">
      <p
        dir="auto"
        className="max-w-[90%] rounded-xl border border-border bg-accent-soft px-3 py-2 text-sm"
      >
        {children}
      </p>
    </div>
  );
}

function SourceChip({
  n,
  title,
  where,
}: {
  n: number;
  title: string;
  where: string;
}) {
  return (
    <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs">
      <span className="font-medium text-primary">{n}</span>
      <span>{title}</span>
      <span className="text-muted-foreground">{where}</span>
    </span>
  );
}

export function ChatPreview({ withBangla = false }: { withBangla?: boolean }) {
  return (
    <div className="space-y-3 p-4">
      <UserBubble>Where does the Calvin cycle take place?</UserBubble>
      <p className="study-text text-sm">
        In the stroma of the chloroplast <CitationPill n={1} />. It uses the ATP
        and NADPH made in the light-dependent reactions <CitationPill n={2} />.
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-muted-foreground">Sources</span>
        <SourceChip n={1} title="Biology notes" where="Page 3" />
        <SourceChip n={2} title="Biology notes" where="Page 2" />
      </div>
      {withBangla ? (
        <>
          <div className="border-t border-border" />
          <UserBubble>ক্যালভিন চক্র কোথায় ঘটে?</UserBubble>
          <p dir="auto" className="study-text text-sm">
            ক্যালভিন চক্র ক্লোরোপ্লাস্টের স্ট্রোমায় ঘটে <CitationPill n={1} />
          </p>
        </>
      ) : null}
    </div>
  );
}

export function SourcePreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "space-y-2 rounded-lg border border-primary bg-accent-soft p-3",
        className,
      )}
    >
      <div className="flex items-start gap-2">
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border-strong bg-surface px-1.5 text-xs font-medium text-primary">
          1
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">Biology notes</p>
          <p className="text-xs text-muted-foreground">Page 3</p>
        </div>
      </div>
      <p className="study-text rounded-md border border-border bg-field px-3 py-2 text-xs">
        The Calvin cycle takes place in the stroma of the chloroplast. It does
        not need light directly, but it depends on the ATP and NADPH made in the
        light-dependent reactions.
      </p>
      <p className="text-xs text-muted-foreground">Match 71%</p>
    </div>
  );
}

export function NotFoundPreview() {
  return (
    <div className="space-y-3 p-4">
      <UserBubble>Who won the 2018 FIFA World Cup?</UserBubble>
      <div className="rounded-xl border border-border bg-surface p-4">
        <div className="flex items-start gap-3">
          <SearchX
            aria-hidden="true"
            strokeWidth={1.75}
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
          />
          <div className="space-y-1">
            <p className="text-sm font-medium">
              I couldn&apos;t find the answer in your notes.
            </p>
            <ul className="list-disc space-y-0.5 pl-4 text-sm text-muted-foreground">
              <li>Try rephrasing the question.</li>
              <li>Check that this chat searches the right documents.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SummaryPreview() {
  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-sm font-medium">Biology notes</p>
        <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
          Medium summary
        </span>
      </div>
      <div className="study-text space-y-2 rounded-xl border border-border bg-surface p-4 text-sm">
        <p className="font-semibold">Photosynthesis at a glance</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Where:</strong> in the chloroplasts of green plant cells.
          </li>
          <li>
            <strong>Stage 1:</strong> light-dependent reactions in the
            thylakoids make ATP, NADPH and oxygen.
          </li>
          <li>
            <strong>Stage 2:</strong> the Calvin cycle in the stroma builds
            sugar from carbon dioxide.
          </li>
        </ul>
      </div>
      <p className="text-xs text-muted-foreground">Export as Markdown</p>
    </div>
  );
}

export function FlashcardPreview() {
  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>4 of 10</span>
        <span>Shuffle</span>
      </div>
      <div className="h-1 rounded-full bg-muted">
        <div className="h-full w-2/5 rounded-full bg-primary" />
      </div>
      <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface p-5 text-center">
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Question
        </span>
        <span className="text-lg">What does RuBisCO do?</span>
        <span className="text-xs text-muted-foreground">
          Tap or press Space to flip
        </span>
      </div>
      <div className="flex justify-between gap-2 text-sm">
        <span className="rounded-lg border border-border px-3 py-2">
          Previous
        </span>
        <span className="rounded-lg bg-primary px-3 py-2 text-on-accent">
          Next
        </span>
      </div>
    </div>
  );
}

const QUIZ_OPTIONS = [
  "Thylakoid membrane",
  "Stroma",
  "Mitochondrial matrix",
  "Cell wall",
] as const;

export function QuizPreview() {
  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Question 2 of 5</span>
        <span>Skip</span>
      </div>
      <div className="h-1 rounded-full bg-muted">
        <div className="h-full w-2/5 rounded-full bg-primary" />
      </div>
      <p className="text-base font-medium">
        Where does the Calvin cycle take place?
      </p>
      <ul className="space-y-2">
        {QUIZ_OPTIONS.map((option, index) => (
          <li
            key={option}
            className={cn(
              "flex items-center gap-3 rounded-lg border p-3 text-sm",
              index === 1
                ? "border-primary bg-accent-soft"
                : "border-border bg-surface",
            )}
          >
            <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-border-strong text-xs font-medium text-muted-foreground">
              {LETTERS[index]}
            </span>
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LibraryPreview() {
  return (
    <div className="space-y-3 p-4">
      <ul className="space-y-1 text-sm">
        <li className="flex items-center gap-2 rounded-md bg-accent-soft px-2.5 py-2 font-medium">
          <Folder aria-hidden="true" strokeWidth={1.75} className="size-4" />
          <span className="flex-1">Biology</span>
          <span className="text-xs text-muted-foreground">3</span>
        </li>
        <li className="flex items-center gap-2 rounded-md px-2.5 py-2">
          <Folder aria-hidden="true" strokeWidth={1.75} className="size-4" />
          <span className="flex-1">Chemistry</span>
          <span className="text-xs text-muted-foreground">2</span>
        </li>
      </ul>
      <ul className="space-y-2">
        {[
          {
            title: "Photosynthesis notes",
            meta: "PDF · 4 pages · English",
            ready: true,
          },
          { title: "Cell biology", meta: "DOCX · English", ready: true },
          { title: "Lecture 5 handout", meta: "PDF · English", ready: false },
        ].map((doc) => (
          <li
            key={doc.title}
            className="rounded-lg border border-border bg-surface p-3"
          >
            <p className="flex items-center gap-2 text-sm font-medium">
              <FileText
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 text-muted-foreground"
              />
              {doc.title}
            </p>
            <p className="mb-2 text-xs text-muted-foreground">{doc.meta}</p>
            <StatusBadge status={doc.ready ? "READY" : "PROCESSING"} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function UploadPreview() {
  return (
    <div className="space-y-3 p-4">
      <div className="rounded-lg border border-dashed border-border-strong bg-field p-5 text-center">
        <Upload
          aria-hidden="true"
          strokeWidth={1.75}
          className="mx-auto size-6 text-muted-foreground"
        />
        <p className="mt-2 text-sm font-medium">Drag a file here or browse</p>
        <p className="text-xs text-muted-foreground">PDF or DOCX</p>
      </div>
      <div className="space-y-2 rounded-lg border border-border bg-surface p-3">
        <p className="flex items-center gap-2 text-sm font-medium">
          <FileText
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-4 text-muted-foreground"
          />
          Lecture 5 handout.pdf
        </p>
        <div className="h-1 rounded-full bg-muted">
          <div className="h-full w-3/4 rounded-full bg-primary" />
        </div>
        <p className="text-xs text-muted-foreground">Uploading… 75%</p>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface p-3">
        <span className="flex items-center gap-2 text-sm">
          <FileText
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-4 text-muted-foreground"
          />
          Biology notes.pdf
        </span>
        <StatusBadge status="READY" />
      </div>
    </div>
  );
}

const CREATE_TILES = [
  {
    icon: BookMarked,
    title: "Summary",
    options: ["Short", "Medium", "Detailed"],
  },
  { icon: Layers, title: "Flashcards", options: ["5 to 30 cards"] },
  { icon: ClipboardCheck, title: "Quiz", options: ["3 to 20 questions"] },
] as const;

export function CreatePreview() {
  return (
    <div className="space-y-2 p-4">
      <p className="text-xs text-muted-foreground">Create from Biology notes</p>
      {CREATE_TILES.map(({ icon: Icon, title, options }) => (
        <div
          key={title}
          className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-primary">
            <Icon aria-hidden="true" strokeWidth={1.75} className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{title}</p>
            <p className="flex flex-wrap gap-1.5 pt-1">
              {options.map((option) => (
                <span
                  key={option}
                  className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
                >
                  {option}
                </span>
              ))}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function BilingualPreview() {
  return (
    <div className="space-y-3 p-4">
      <p className="text-xs text-muted-foreground">English notes</p>
      <UserBubble>What is the powerhouse of the cell?</UserBubble>
      <p className="study-text text-sm">
        Mitochondria release energy from glucose during aerobic respiration{" "}
        <CitationPill n={1} />
      </p>
      <div className="border-t border-border" />
      <p className="text-xs text-muted-foreground">বাংলা নোট</p>
      <UserBubble>সালোকসংশ্লেষণের হার কীসের উপর নির্ভর করে?</UserBubble>
      <p dir="auto" className="study-text text-sm">
        আলোর তীব্রতা, কার্বন ডাই-অক্সাইডের ঘনত্ব এবং তাপমাত্রা হারকে প্রভাবিত
        করে <CitationPill n={1} />
      </p>
    </div>
  );
}
