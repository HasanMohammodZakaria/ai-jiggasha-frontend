import type { Metadata } from "next";

import { ActionLink } from "../../../features/landing/components/action-link";
import { CtaSection } from "../../../features/landing/components/cta-section";
import { DetailSection } from "../../../features/landing/components/detail-section";
import { FeatureCard } from "../../../features/landing/components/feature-card";
import { LandingSection } from "../../../features/landing/components/landing-section";
import { PageHero } from "../../../features/landing/components/page-hero";
import { SectionHeader } from "../../../features/landing/components/section-header";
import { SCENARIOS, WORKFLOW_STEPS } from "../../../features/landing/content";

export const metadata: Metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From a raw document to active revision"
        description="Upload your notes, let Jiggasha index them, then ask, summarise and practise. Every step keeps you close to your own material."
      >
        <ActionLink href="/register">Get started</ActionLink>
        <ActionLink href="/trust" variant="outline">
          Read about trust and privacy
        </ActionLink>
      </PageHero>

      {WORKFLOW_STEPS.map((step, index) => (
        <DetailSection
          key={step.title}
          icon={step.icon}
          title={step.title}
          description={step.description}
          points={step.points}
          tinted={index % 2 === 1}
        />
      ))}

      <LandingSection>
        <SectionHeader
          eyebrow="Use cases"
          title="Practical ways students use it"
          description="The same workflow fits different kinds of studying."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {SCENARIOS.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </LandingSection>

      <CtaSection
        title="Ready to open your study workspace?"
        description="Create an account and upload your first document, or read how your files are handled first."
        primary={{ label: "Get started", href: "/register" }}
        secondary={{ label: "Trust and privacy", href: "/trust" }}
      />
    </>
  );
}
