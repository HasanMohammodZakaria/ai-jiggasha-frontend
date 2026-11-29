"use client";

import { createContext, useContext } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { cn } from "../../lib/utils";

const CITE_PREFIX = "#cite-";

const CitationContext = createContext<((index: number) => void) | null>(null);

/** Turns [n] into a link, only where source n exists. Existing links like [1](url) are left alone. */
function linkCitations(content: string, sourceCount: number): string {
  return content.replace(/\[(\d{1,2})\](?!\()/g, (match, digits: string) => {
    const index = Number(digits);
    return index >= 1 && index <= sourceCount
      ? `[${index}](${CITE_PREFIX}${index})`
      : match;
  });
}

function CitationPill({ index }: { index: number }) {
  const onCitationClick = useContext(CitationContext);

  const className =
    "mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-border-strong bg-accent-soft px-1.5 align-baseline text-xs font-medium text-primary";

  if (!onCitationClick) {
    return <span className={className}>{index}</span>;
  }

  return (
    <button
      type="button"
      aria-label={`Open source ${index}`}
      onClick={() => onCitationClick(index)}
      className={cn(className, "hover:bg-surface-hover")}
    >
      {index}
    </button>
  );
}

const components: Components = {
  a: ({ href, children }) => {
    if (href?.startsWith(CITE_PREFIX)) {
      const index = Number(href.slice(CITE_PREFIX.length));
      if (Number.isInteger(index)) {
        return <CitationPill index={index} />;
      }
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline underline-offset-2"
      >
        {children}
      </a>
    );
  },
  p: ({ children }) => <p className="my-3 first:mt-0 last:mb-0">{children}</p>,
  h1: ({ children }) => (
    <h3 className="mt-5 mb-2 text-lg font-semibold first:mt-0">{children}</h3>
  ),
  h2: ({ children }) => (
    <h3 className="mt-5 mb-2 text-lg font-semibold first:mt-0">{children}</h3>
  ),
  h3: ({ children }) => (
    <h4 className="mt-4 mb-2 text-base font-semibold first:mt-0">{children}</h4>
  ),
  h4: ({ children }) => (
    <h5 className="mt-4 mb-2 text-base font-medium first:mt-0">{children}</h5>
  ),
  ul: ({ children }) => (
    <ul className="my-3 list-disc space-y-1 pl-5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-3 list-decimal space-y-1 pl-5">{children}</ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-3 border-l-2 border-border-strong pl-3 text-muted-foreground">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-4 border-border" />,
  code: ({ children }) => (
    <code className="rounded bg-surface-hover px-1 py-0.5 font-mono text-[0.9em]">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-3 overflow-x-auto rounded-lg border border-border bg-field p-3 text-sm [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-border bg-surface px-3 py-1.5 text-left font-medium">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-border px-3 py-1.5">{children}</td>
  ),
};

export type MarkdownContentProps = {
  content: string;
  /** Number of sources of the message. [n] with n above this stays plain text. */
  sourceCount?: number;
  onCitationClick?: (index: number) => void;
  className?: string;
};

/** The renderer itself. Import MarkdownContent instead, which loads this file on demand. */
export function MarkdownRenderer({
  content,
  sourceCount = 0,
  onCitationClick,
  className,
}: MarkdownContentProps) {
  return (
    <CitationContext.Provider value={onCitationClick ?? null}>
      <div
        dir="auto"
        className={cn("study-text text-[0.9375rem] wrap-break-word", className)}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {linkCitations(content, sourceCount)}
        </ReactMarkdown>
      </div>
    </CitationContext.Provider>
  );
}
