import { ActionLink } from "./action-link";
import { LandingSection } from "./landing-section";
import { MockWindow } from "./mock-window";
import { NotFoundPreview, SourcePreview } from "./previews";
import { SectionHeader } from "./section-header";
import { TRUST_HIGHLIGHTS } from "../content";

/** Landing page trust block: four highlights next to an honest "not found" example. */
export function TrustSnapshot() {
  return (
    <LandingSection id="trust">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-6">
          <SectionHeader
            eyebrow="Trust"
            title="Built to be checked, not just believed"
            description="Every answer points back to your own documents, and a missing answer is never disguised."
          />
          <ul className="space-y-4">
            {TRUST_HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-primary">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4"
                  />
                </span>
                <div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <ActionLink href="/trust" variant="outline">
            Read about trust and privacy
          </ActionLink>
        </div>

        <MockWindow title="Honest answers">
          <NotFoundPreview />
          <div className="border-t border-border p-4">
            <SourcePreview />
          </div>
        </MockWindow>
      </div>
    </LandingSection>
  );
}
