import { PageContainer } from "../../../components/shared/page-container";
import { PROOF_POINTS } from "../content";

export function ProofStrip() {
  return (
    <section aria-label="At a glance" className="border-b border-border">
      <PageContainer className="grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_POINTS.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon
              aria-hidden="true"
              strokeWidth={1.75}
              className="mt-0.5 size-5 shrink-0 text-primary"
            />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
        ))}
      </PageContainer>
    </section>
  );
}
