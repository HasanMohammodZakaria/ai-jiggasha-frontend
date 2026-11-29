import { Lock, Quote, TriangleAlert } from "lucide-react";
import type { Metadata } from "next";

import { ActionLink } from "../../../features/landing/components/action-link";
import { CtaSection } from "../../../features/landing/components/cta-section";
import { DetailSection } from "../../../features/landing/components/detail-section";
import { PageHero } from "../../../features/landing/components/page-hero";

export const metadata: Metadata = { title: "Trust and privacy" };

export default function TrustPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust"
        title="Accuracy and privacy matter when you study"
        description="A wrong answer you cannot check is worse than no answer. Jiggasha is designed so you can always trace a claim back to your own notes, and so your files stay yours."
      >
        <ActionLink href="/register">Get started</ActionLink>
        <ActionLink href="/features" variant="outline">
          Explore features
        </ActionLink>
      </PageHero>

      <DetailSection
        icon={Quote}
        title="Source grounding and citation transparency"
        description="Answers are written from passages retrieved from your documents, not from the open internet."
        points={[
          "Citation titles, pages, section headings and excerpts come from your stored documents, never from the AI's own text.",
          "If no passage is relevant enough, no answer is generated and you are told so.",
          "Old chats keep their citations, even after you delete a document.",
          "Still verify the important points: open the source and read the passage in context.",
        ]}
      />

      <DetailSection
        icon={Lock}
        tinted
        title="Document privacy and user control"
        description="Your notes are private to your account, and you decide how long they stay."
        points={[
          "Other users can never see your documents, chats or study materials.",
          "To answer questions and build summaries, your note text is sent to third-party AI services for processing.",
          "Files are stored privately and opened through short-lived links that expire after 5 minutes.",
          "Delete a document and its file and search index are removed. You can also delete chats, summaries, flashcards and quizzes.",
        ]}
      />

      <DetailSection
        icon={TriangleAlert}
        title="Reliability and study boundaries"
        description="Jiggasha is a study aid. It does not replace your textbook, your teacher or your own judgement."
        points={[
          "Only text-based PDF and DOCX files are supported. Scanned documents cannot be read yet.",
          "Answers may be weaker in Bangla and some other languages, especially when a backup model is used. A badge tells you when that happens.",
          "AI can still misread a passage, so treat answers as a starting point and check the cited source.",
          "The interface stays calm and consistent in dark and light themes, so you can focus on reading.",
        ]}
      />

      <CtaSection
        title="Study with answers you can check"
        description="Upload a document and see exactly where each answer comes from."
        primary={{ label: "Get started", href: "/register" }}
        secondary={{ label: "How it works", href: "/how-it-works" }}
      />
    </>
  );
}
