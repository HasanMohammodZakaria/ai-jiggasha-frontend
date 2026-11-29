import {
  BookMarked,
  ClipboardCheck,
  Languages,
  MessageSquare,
} from "lucide-react";
import type { Metadata } from "next";

import { ActionLink } from "../../../features/landing/components/action-link";
import { CtaSection } from "../../../features/landing/components/cta-section";
import { DetailSection } from "../../../features/landing/components/detail-section";
import { PageHero } from "../../../features/landing/components/page-hero";

export const metadata: Metadata = { title: "Features" };

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="A study workspace, not a generic chatbot"
        description="Jiggasha only answers from the notes you upload, shows where each answer came from, and gives you the tools to revise: summaries, flashcards and quizzes."
      >
        <ActionLink href="/register">Get started</ActionLink>
        <ActionLink href="/how-it-works" variant="outline">
          See how it works
        </ActionLink>
      </PageHero>

      <DetailSection
        id="chat"
        icon={MessageSquare}
        title="Source-grounded chat and citations"
        description="Ask a question in your own words. The answer is written from the passages of your documents that match best."
        points={[
          "Numbered citations sit inside the answer and open the page (PDF) or section heading (DOCX) it used.",
          "Each source shows the matching excerpt, so you can verify the claim yourself.",
          "If nothing in your notes is relevant, Jiggasha says it could not find the answer instead of guessing.",
          "Search all your notes, one subject, or up to 20 chosen documents.",
        ]}
      />

      <DetailSection
        id="summaries"
        icon={BookMarked}
        tinted
        title="Summaries and study notes"
        description="Long handouts and chapters become something you can read in minutes."
        points={[
          "Choose a short, medium or detailed summary of any ready document.",
          "Summaries are saved, shown as clean formatted text and can be exported as a Markdown file.",
          "Create flashcard sets and study them one card at a time, with shuffle and an overview mode.",
          "Export flashcards as CSV or JSON.",
        ]}
      />

      <DetailSection
        id="quizzes"
        icon={ClipboardCheck}
        title="Quizzes and organised documents"
        description="Test what you remember, then keep your materials in order."
        points={[
          "Generate multiple-choice quizzes of 3 to 20 questions. Correct answers stay hidden until you submit.",
          "Results show the right answer, an explanation and the page or section it came from.",
          "Every attempt is saved, so you can retake a quiz and watch your score improve.",
          "Group documents into subjects, track their processing status, and rename or move them any time.",
        ]}
      />

      <DetailSection
        id="workspace"
        icon={Languages}
        tinted
        title="Bilingual and theme-ready"
        description="Built for how students in Bangladesh actually study."
        points={[
          "Notes, questions and answers can be in Bangla or English and render with comfortable line spacing.",
          "A calm dark theme is the default, with a warm paper-toned light theme one click away.",
          "Layouts adapt from phone to desktop, with the library and sources in drawers on small screens.",
          "Keyboard-friendly and respects reduced-motion settings.",
        ]}
      />

      <CtaSection
        title="Try it with your own notes"
        description="Upload one document and see how your study session changes."
        primary={{ label: "Get started", href: "/register" }}
        secondary={{ label: "See how it works", href: "/how-it-works" }}
      />
    </>
  );
}
