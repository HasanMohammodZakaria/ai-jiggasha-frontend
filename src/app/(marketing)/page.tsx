import { PageContainer } from "../../components/shared/page-container";

const PLACEHOLDER_SECTIONS = [
  { id: "features", title: "Features" },
  { id: "how-it-works", title: "How it works" },
  { id: "trust", title: "Trust" },
] as const;

export default function HomePage() {
  return (
    <PageContainer className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Ask your notes. Get answers you can verify.
      </h1>
      <p className="measure mt-3 text-muted-foreground">
        Placeholder page. The landing page content is built in Step 2.
      </p>

      {PLACEHOLDER_SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="mt-16 min-h-[50vh] scroll-mt-20"
        >
          <h2 className="text-xl font-semibold">{section.title}</h2>
          <p className="mt-2 text-muted-foreground">
            Section content arrives in Step 2.
          </p>
        </section>
      ))}
    </PageContainer>
  );
}
