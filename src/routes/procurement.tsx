import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { images, pageHead } from "@/lib/catalogue";
import { PageIntro, ProcessSection, QuoteBand } from "@/components/novi/sections";
export const Route = createFileRoute("/procurement")({
  head: () =>
    pageHead(
      "Procurement & sourcing",
      "Simplify business procurement with NOVI: request, source, quote, fulfil and deliver through one reliable partner.",
    ),
  component: Procurement,
});
function Procurement() {
  return (
    <>
      <PageIntro
        eyebrow="PROCUREMENT & SOURCING"
        title="Less complexity. More possibility."
        description="From a single product to a multi-category supply request, we help you bring your requirements together."
      />
      <section className="section">
        <div className="site-container about-grid">
          <div>
            <span className="eyebrow">YOUR REQUIREMENTS, OUR FOCUS</span>
            <h2>One partner for your next procurement.</h2>
            <p>
              Share your product list, quantities, preferred specifications and delivery location.
              NOVI will source suitable options and prepare a quotation around your needs.
            </p>
            <p>
              Our approach puts clear communication, quality-conscious sourcing and business
              efficiency first. Product details and fulfilment arrangements are confirmed in your
              quotation.
            </p>
            <Button asChild size="lg">
              <Link to="/quote">
                Discuss your requirements <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="about-image">
            <img
              src={images.procurement}
              alt="Organized business supply sourcing environment"
              width={960}
              height={680}
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <ProcessSection />
      <QuoteBand />
    </>
  );
}
