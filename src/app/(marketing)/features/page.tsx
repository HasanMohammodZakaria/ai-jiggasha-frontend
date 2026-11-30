import {
  BookMarked,
  ClipboardCheck,
  FolderOpen,
  Languages,
  Layers,
  MessageSquare,
} from "lucide-react";
import type { Metadata } from "next";

import { ActionLink } from "../../../features/landing/components/action-link";
import { AnchorNav } from "../../../features/landing/components/anchor-nav";
import { ComparisonTable } from "../../../features/landing/components/comparison-table";
import { CtaSection } from "../../../features/landing/components/cta-section";
import { FeatureSplit } from "../../../features/landing/components/feature-split";
import { LandingSection } from "../../../features/landing/components/landing-section";
import { PageHero } from "../../../features/landing/components/page-hero";
import {
  BilingualPreview,
  ChatPreview,
  FlashcardPreview,
  LibraryPreview,
  QuizPreview,
  SourcePreview,
  SummaryPreview,
} from "../../../features/landing/components/previews";
import { SectionHeader } from "../../../features/landing/components/section-header";

export const metadata: Metadata = { title: "Features" };

const SECTION_LINKS = [
  { label: "Cited chat", href: "#chat" },
  { label: "Summaries", href: "#summaries" },
  { label: "Flashcards", href: "#flashcards" },
  { label: "Quizzes", href: "#quizzes" },
  { label: "Library", href: "#library" },
  { label: "Bilingual", href: "#bilingual" },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="A study workspace, not a generic chatbot"
        description="Jiggasha answers only from the notes you upload, shows where each answer came from, and gives you the tools to revise: summaries, flashcards and quizzes."
        below={<AnchorNav links={SECTION_LINKS} />}
      >
        <ActionLink href="/register">Get started</ActionLink>
        <ActionLink href="/how-it-works" variant="outline">
          See how it works
        </ActionLink>
      </PageHero>

      <FeatureSplit
        id="chat"
        eyebrow="Cited chat"
        icon={MessageSquare}
        title="Source-grounded chat and citations"
        description="Ask a question in your own words. The answer is written from the passages of your documents that match best."
        points={[
          "Numbered citations sit inside the answer and open the page (PDF) or section heading (DOCX) they used.",
          "Each source shows the matching excerpt, so you can verify the claim yourself.",
          "If nothing in your notes is relevant, Jiggasha says it could not find the answer instead of guessing.",
          "Search all your notes, one subject, or up to 20 chosen documents.",
        ]}
        visualTitle="Chat with sources"
        visual={
          <>
            <ChatPreview />
            <div className="border-t border-border p-4">
              <SourcePreview />
            </div>
          </>
        }
      />

      <FeatureSplit
        id="summaries"
        reverse
        tinted
        eyebrow="Summaries"
        icon={BookMarked}
        title="Summaries and study notes"
        description="Long handouts and chapters become something you can read in minutes."
        points={[
          "Choose a short, medium or detailed summary of any ready document.",
          "Summaries are saved, shown as clean formatted text and can be exported as a Markdown file.",
          "Bangla and English documents are both supported.",
        ]}
        visualTitle="A saved summary"
        visual={<SummaryPreview />}
      />

      <FeatureSplit
        id="flashcards"
        eyebrow="Flashcards"
        icon={Layers}
        title="Flashcards for quick recall"
        description="Turn a document into a set of cards and practise one at a time."
        points={[
          "Generate 5 to 30 cards from any ready document.",
          "Flip with a tap or the Space key, move with the arrow keys, and shuffle the order.",
          "An overview mode lists every card, and sets export as CSV or JSON.",
        ]}
        visualTitle="Study mode"
        visual={<FlashcardPreview />}
      />

      <FeatureSplit
        id="quizzes"
        reverse
        tinted
        eyebrow="Quizzes"
        icon={ClipboardCheck}
        title="Quizzes that explain themselves"
        description="Test what you remember before an exam, then see why each answer is right."
        points={[
          "Generate multiple-choice quizzes of 3 to 20 questions. Correct answers stay hidden until you submit.",
          "Skip a question, review everything, then submit once.",
          "Results show the right answer, an explanation and the page or section it came from.",
          "Every attempt is saved, so you can retake a quiz and watch your score improve.",
        ]}
        visualTitle="Taking a quiz"
        visual={<QuizPreview />}
      />

      <FeatureSplit
        id="library"
        eyebrow="Library"
        icon={FolderOpen}
        title="A library that stays organised"
        description="Your notes, chats and study materials live in one place."
        points={[
          "Group documents into subjects, for example one per course.",
          "See each document's status, type, size, pages and language.",
          "Rename or move documents any time, and delete what you no longer need.",
        ]}
        visualTitle="Subjects and documents"
        visual={<LibraryPreview />}
      />

      <FeatureSplit
        id="bilingual"
        reverse
        tinted
        eyebrow="Bilingual and theme-ready"
        icon={Languages}
        title="Built for how students in Bangladesh study"
        description="Bangla and English read comfortably, in a dark theme by default or a warm light theme."
        points={[
          "Notes, questions and answers can be in Bangla or English, with comfortable line spacing.",
          "A calm dark theme is the default, with a paper-toned light theme one click away.",
          "Layouts adapt from phone to desktop, with the library and sources in drawers on small screens.",
          "Keyboard friendly, and it respects reduced-motion settings.",
        ]}
        visualTitle="Bangla and English"
        visual={<BilingualPreview />}
      />

      <LandingSection>
        <SectionHeader
          align="center"
          eyebrow="Why a workspace"
          title="How Jiggasha differs from a generic chatbot"
          description="A chat box is great for open questions. Studying from your own material needs more."
        />
        <ComparisonTable />
      </LandingSection>

      <CtaSection
        title="Try it with your own notes"
        description="Upload one document and see how your study session changes."
        primary={{ label: "Get started", href: "/register" }}
        secondary={{ label: "See how it works", href: "/how-it-works" }}
      />
    </>
  );
}
