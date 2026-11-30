import { MockWindow } from "./mock-window";
import { ChatPreview, SourcePreview } from "./previews";

const PARTS = [
  {
    title: "Numbered citation",
    text: "Each number in the answer points to one source passage.",
  },
  {
    title: "Where it came from",
    text: "The document title and the page (PDF) or section heading (DOCX) are read from your stored document, never written by the AI.",
  },
  {
    title: "The excerpt",
    text: "The passage itself, so you can check the claim against the original words.",
  },
  {
    title: "Match",
    text: "A hint of how closely the passage fits your question. It is not a guarantee that the answer is right.",
  },
] as const;

/** A sample answer next to an explanation of every part of its citations. */
export function AnswerAnatomy() {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <MockWindow title="A cited answer">
        <ChatPreview />
        <div className="border-t border-border p-4">
          <SourcePreview />
        </div>
      </MockWindow>

      <ol className="space-y-4">
        {PARTS.map((part, index) => (
          <li key={part.title} className="flex gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-sm font-semibold text-primary">
              {index + 1}
            </span>
            <div>
              <h3 className="text-base font-medium">{part.title}</h3>
              <p className="study-text text-sm text-muted-foreground">
                {part.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
