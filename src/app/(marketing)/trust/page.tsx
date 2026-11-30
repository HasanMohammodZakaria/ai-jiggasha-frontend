import { Lock, TriangleAlert, SearchX } from "lucide-react";
import type { Metadata } from "next";

import { ActionLink } from "../../../features/landing/components/action-link";
import { AnswerAnatomy } from "../../../features/landing/components/answer-anatomy";
import { CtaSection } from "../../../features/landing/components/cta-section";
import { Faq } from "../../../features/landing/components/faq";
import { FeatureCard } from "../../../features/landing/components/feature-card";
import { FeatureSplit } from "../../../features/landing/components/feature-split";
import { InfoPanel } from "../../../features/landing/components/info-panel";
import { LandingSection } from "../../../features/landing/components/landing-section";
import { PageHero } from "../../../features/landing/components/page-hero";
import { NotFoundPreview } from "../../../features/landing/components/previews";
import { SectionHeader } from "../../../features/landing/components/section-header";
import { TRUST_FAQ, TRUST_PRINCIPLES } from "../../../features/landing/content";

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

      <LandingSection>
        <SectionHeader
          align="center"
          eyebrow="Our commitments"
          title="Three principles behind every answer"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {TRUST_PRINCIPLES.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </LandingSection>

      <LandingSection tinted>
        <SectionHeader
          eyebrow="Citation transparency"
          title="How to read a cited answer"
          description="Answers are written from passages retrieved from your documents. Here is what each part of a citation tells you, and why you should still verify the important points."
        />
        <AnswerAnatomy />
      </LandingSection>

      <FeatureSplit
        eyebrow="Honest answers"
        icon={SearchX}
        title="“Not found” is a valid answer"
        description="When your notes do not contain what you asked, Jiggasha says so instead of making something up."
        points={[
          "If no passage is relevant enough, no answer is generated and you are told so.",
          "Citation titles, pages, section headings and excerpts come from your stored documents, never from the AI's own text.",
          "Old chats keep their citations, even after you delete a document.",
        ]}
        visualTitle="When nothing matches"
        visual={<NotFoundPreview />}
      />

      <LandingSection tinted>
        <SectionHeader
          eyebrow="Privacy and control"
          title="Your notes are private, and you decide how long they stay"
          description="Here is what happens to your files, and what you can do about it."
          className="max-w-3xl"
        />
        <div className="grid gap-4 md:grid-cols-2">
          <InfoPanel
            title="What happens to your files"
            icon={Lock}
            points={[
              "Only your account can see your documents, chats and study materials.",
              "To index your notes and write answers, note text is sent to third-party AI services for processing.",
              "Files are stored privately and opened through links that expire after 5 minutes.",
            ]}
          />
          <InfoPanel
            title="What you control"
            points={[
              "Delete a document to remove its file, passages and search index.",
              "Delete chats, summaries, flashcard sets and quizzes at any time.",
              "Older chats keep their cited excerpts until you delete those chats.",
            ]}
          />
        </div>
      </LandingSection>

      <LandingSection>
        <SectionHeader
          eyebrow="Study boundaries"
          title="Honest limits"
          description="Jiggasha is a study aid. It does not replace your textbook, your teacher or your own judgement."
        />
        <InfoPanel
          title="What to keep in mind"
          icon={TriangleAlert}
          points={[
            "Only text-based PDF and DOCX files are supported. Scanned documents cannot be read yet.",
            "Answers may be weaker in Bangla and some other languages, especially when a backup model is used. A badge tells you when that happens.",
            "AI can still misread a passage, so treat answers as a starting point and check the cited source.",
            "The interface stays calm and consistent in dark and light themes, so you can focus on reading.",
          ]}
        />
      </LandingSection>

      <LandingSection tinted>
        <SectionHeader
          align="center"
          eyebrow="FAQ"
          title="Questions about trust and privacy"
        />
        <Faq items={TRUST_FAQ} />
      </LandingSection>

      <CtaSection
        title="Study with answers you can check"
        description="Upload a document and see exactly where each answer comes from."
        primary={{ label: "Get started", href: "/register" }}
        secondary={{ label: "How it works", href: "/how-it-works" }}
      />
    </>
  );
}
