import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/catalogue";
import { PageIntro, AboutSection, WhySection, QuoteBand } from "@/components/novi/sections";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About NOVI",
      "Meet NOVI Technology and General Supply Limited, a customer-focused sourcing and technology partner in Dar es Salaam.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT NOVI"
        title="Your business. Our commitment."
        description="A modern, customer-focused partner for technology, procurement and the everyday essentials your organization relies on."
      />
      <AboutSection />
      <WhySection />
      <QuoteBand />
    </>
  );
}
