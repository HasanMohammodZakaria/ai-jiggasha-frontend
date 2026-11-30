import type { Metadata } from "next";

import { ActionLink } from "../../features/landing/components/action-link";
import { CtaSection } from "../../features/landing/components/cta-section";
import { Faq } from "../../features/landing/components/faq";
import { FeatureBento } from "../../features/landing/components/feature-bento";
import { Hero } from "../../features/landing/components/hero";
import { LandingSection } from "../../features/landing/components/landing-section";
import { NumberedGrid } from "../../features/landing/components/numbered-grid";
import { ProofStrip } from "../../features/landing/components/proof-strip";
import { SectionHeader } from "../../features/landing/components/section-header";
import { TrustSnapshot } from "../../features/landing/components/trust-snapshot";
import { LANDING_FAQ, LANDING_STEPS } from "../../features/landing/content";

export const metadata: Metadata = {
  title: "Ask your notes. Get answers you can verify.",
};

export default function LandingPage() {
  return (
    <>
      <Hero />
      <ProofStrip />

      <LandingSection id="features">
        <SectionHeader
          align="center"
          eyebrow="Features"
          title="Everything you need to study from your own notes"
          description="One focused workspace instead of a generic chatbot."
        />
        <FeatureBento />
        <div className="flex justify-center">
          <ActionLink href="/features" variant="outline">
            Explore all features
          </ActionLink>
        </div>
      </LandingSection>

      <LandingSection id="how-it-works" tinted>
        <SectionHeader
          align="center"
          eyebrow="How it works"
          title="From a raw document to active revision"
          description="Three steps, and you are studying."
        />
        <NumberedGrid items={LANDING_STEPS} columns={3} />
        <div className="flex justify-center">
          <ActionLink href="/how-it-works" variant="outline">
            See the full workflow
          </ActionLink>
        </div>
      </LandingSection>

      <TrustSnapshot />

      <LandingSection id="faq" tinted>
        <SectionHeader
          align="center"
          eyebrow="FAQ"
          title="Questions students ask"
        />
        <Faq items={LANDING_FAQ} />
      </LandingSection>

      <CtaSection
        title="Start studying with your own notes"
        description="Create an account, upload a document and ask your first question in a few minutes."
        primary={{ label: "Get started", href: "/register" }}
        secondary={{ label: "Log in", href: "/login" }}
      />
    </>
  );
}
