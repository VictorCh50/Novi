import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/catalogue";
import { PageIntro, SolutionsSection, QuoteBand } from "@/components/novi/sections";
export const Route = createFileRoute("/solutions")({
  head: () =>
    pageHead(
      "Business supply solutions",
      "Explore NOVI technology, office supplies, general supplies, hygiene, corporate branding and workplace sourcing solutions.",
    ),
  component: Solutions,
});
function Solutions() {
  return (
    <>
      <PageIntro
        eyebrow="OUR SOLUTIONS"
        title="Built around your business needs."
        description="One point of contact for the technology, supplies and sourcing requirements that keep your business moving."
      />
      <SolutionsSection full />
      <QuoteBand />
    </>
  );
}
