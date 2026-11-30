import { Check, Minus } from "lucide-react";

const ROWS = [
  {
    topic: "Where answers come from",
    generic: "Its general training and the open web, depending on the tool",
    jiggasha: "Only passages from the notes you upload",
  },
  {
    topic: "Showing sources",
    generic: "Often none, or links you have to check yourself",
    jiggasha: "The page or section, plus the excerpt, for every answer",
  },
  {
    topic: "When it does not know",
    generic: "May still give a confident answer",
    jiggasha: "Says it could not find the answer in your notes",
  },
  {
    topic: "Revision tools",
    generic: "Mostly a chat box",
    jiggasha: "Summaries, flashcards and quizzes from the same notes",
  },
  {
    topic: "Your materials",
    generic: "Pasted into each new chat",
    jiggasha: "Kept in a library of subjects and documents",
  },
] as const;

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full min-w-xl border-collapse text-left text-sm">
        <caption className="sr-only">
          A generic chatbot compared with Jiggasha
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="p-4">
              <span className="sr-only">Topic</span>
            </th>
            <th scope="col" className="p-4 font-medium text-muted-foreground">
              A generic chatbot
            </th>
            <th
              scope="col"
              className="bg-accent-soft p-4 font-medium text-primary"
            >
              Jiggasha
            </th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr
              key={row.topic}
              className="border-b border-border last:border-b-0"
            >
              <th scope="row" className="p-4 align-top font-medium">
                {row.topic}
              </th>
              <td className="p-4 align-top text-muted-foreground">
                <span className="flex gap-2">
                  <Minus
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0"
                  />
                  {row.generic}
                </span>
              </td>
              <td className="bg-accent-soft p-4 align-top">
                <span className="flex gap-2">
                  <Check
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  {row.jiggasha}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
