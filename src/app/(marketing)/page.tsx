// import { PageContainer } from "../../components/shared/page-container";

// const PLACEHOLDER_SECTIONS = [
//   { id: "features", title: "Features" },
//   { id: "how-it-works", title: "How it works" },
//   { id: "trust", title: "Trust" },
// ] as const;

// export default function HomePage() {
//   return (
//     <PageContainer className="py-16">
//       <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
//         Ask your notes. Get answers you can verify.
//       </h1>
//       <p className="measure mt-3 text-muted-foreground">
//         Placeholder page. The landing page content is built in Step 2.
//       </p>

//       {PLACEHOLDER_SECTIONS.map((section) => (
//         <section
//           key={section.id}
//           id={section.id}
//           className="mt-16 min-h-[50vh] scroll-mt-20"
//         >
//           <h2 className="text-xl font-semibold">{section.title}</h2>
//           <p className="mt-2 text-muted-foreground">
//             Section content arrives in Step 2.
//           </p>
//         </section>
//       ))}
//     </PageContainer>
//   );
// }

import type { Metadata } from "next";

import { PageContainer } from "../../components/shared/page-container";
import { ActionLink } from "../../features/landing/components/action-link";
import { CtaSection } from "../../features/landing/components/cta-section";
import { FeatureCard } from "../../features/landing/components/feature-card";
import { LandingSection } from "../../features/landing/components/landing-section";
import { SectionHeader } from "../../features/landing/components/section-header";
import { StepFlow } from "../../features/landing/components/step-flow";
import { WorkspacePreview } from "../../features/landing/components/workspace-preview";
import {
  CORE_FEATURES,
  LANDING_STEPS,
  TRUST_HIGHLIGHTS,
} from "../../features/landing/content";

export const metadata: Metadata = {
  title: "Ask your notes. Get answers you can verify.",
};

export default function LandingPage() {
  return (
    <>
      <section className="border-b border-border">
        <PageContainer className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wide text-primary uppercase">
              AI study workspace
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Ask your notes. Get answers you can verify.
            </h1>
            <p className="study-text max-w-xl text-base text-muted-foreground sm:text-lg">
              Upload your PDFs and documents, then turn them into summaries,
              quizzes and flashcards. Chat with your notes and see the exact
              page behind every answer.
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <ActionLink href="/register">Get started</ActionLink>
              <ActionLink href="/how-it-works" variant="outline">
                See how it works
              </ActionLink>
            </div>
            <p className="text-xs text-muted-foreground">
              Text-based PDF and DOCX files. Works with Bangla and English
              notes.
            </p>
          </div>
          <WorkspacePreview />
        </PageContainer>
      </section>

      <LandingSection id="features">
        <SectionHeader
          eyebrow="Features"
          title="Everything you need to study from your own notes"
          description="One focused workspace instead of a generic chatbot."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_FEATURES.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
        <ActionLink href="/features" variant="outline">
          Explore all features
        </ActionLink>
      </LandingSection>

      <LandingSection id="how-it-works" tinted>
        <SectionHeader
          eyebrow="How it works"
          title="From a raw document to active revision"
          description="Three steps, and you are studying."
        />
        <StepFlow steps={LANDING_STEPS} />
        <ActionLink href="/how-it-works" variant="outline">
          See the full workflow
        </ActionLink>
      </LandingSection>

      <LandingSection id="trust">
        <SectionHeader
          eyebrow="Trust"
          title="Built to be checked, not just believed"
          description="Every answer points back to your own documents."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
        <ActionLink href="/trust" variant="outline">
          Read about trust and privacy
        </ActionLink>
      </LandingSection>

      <CtaSection
        title="Start studying with your own notes"
        description="Create a free account, upload a document and ask your first question in a few minutes."
        primary={{ label: "Get started", href: "/register" }}
        secondary={{ label: "Log in", href: "/login" }}
      />
    </>
  );
}
