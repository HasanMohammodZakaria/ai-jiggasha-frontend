import type { Metadata } from "next";

import { ActionLink } from "../../../features/landing/components/action-link";
import { CtaSection } from "../../../features/landing/components/cta-section";
import { FeatureSplit } from "../../../features/landing/components/feature-split";
import { LandingSection } from "../../../features/landing/components/landing-section";
import { NumberedGrid } from "../../../features/landing/components/numbered-grid";
import { PageHero } from "../../../features/landing/components/page-hero";
import { ScenarioCard } from "../../../features/landing/components/scenario-card";
import { SectionHeader } from "../../../features/landing/components/section-header";
import { WORKFLOW_VISUALS } from "../../../features/landing/components/workflow-visuals";
import {
  PIPELINE,
  SCENARIOS,
  WORKFLOW_STEPS,
} from "../../../features/landing/content";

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
        <FeatureSplit
          key={step.title}
          id={`step-${index + 1}`}
          eyebrow={`Step ${index + 1}`}
          icon={step.icon}
          title={step.title}
          description={step.description}
          points={step.points}
          visualTitle={WORKFLOW_VISUALS[index].title}
          visual={WORKFLOW_VISUALS[index].node}
          reverse={index % 2 === 1}
          tinted={index % 2 === 1}
        />
      ))}

      <LandingSection>
        <SectionHeader
          align="center"
          eyebrow="Behind the scenes"
          title="What happens after you upload"
          description="Four stages turn a file into something you can ask questions about."
        />
        <NumberedGrid items={PIPELINE} columns={4} />
      </LandingSection>

      <LandingSection tinted>
        <SectionHeader
          align="center"
          eyebrow="Use cases"
          title="Practical ways students use it"
          description="The same workflow fits different kinds of studying."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {SCENARIOS.map((item) => (
            <ScenarioCard key={item.title} {...item} />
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
