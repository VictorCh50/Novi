import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead, whatsappUrl } from "@/lib/catalogue";
import { PageIntro } from "@/components/novi/sections";
import { RequestForm } from "@/components/novi/request-form";
export const Route = createFileRoute("/quote")({
  head: () =>
    pageHead(
      "Request a quotation",
      "Prepare a multi-product quotation request for NOVI and share your business requirements directly through WhatsApp.",
    ),
  component: Quote,
});
function Quote() {
  return (
    <>
      <PageIntro
        eyebrow="REQUEST A QUOTE"
        title="Your next requirement starts here."
        description="Tell us what you need. Bring multiple products together in one clear, tailored quotation request."
      />
      <section className="section">
        <div className="site-container form-layout">
          <RequestForm />
          <aside className="form-sidebar">
            <span className="eyebrow">LET’S MAKE IT SIMPLE</span>
            <h3>
              One request.
              <br />
              One reliable partner.
            </h3>
            <p>
              Include quantities, preferred specifications and your delivery location so we can
              understand your needs.
            </p>
            <p>
              All product options, pricing and fulfilment arrangements are confirmed during the
              quotation process.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/products">
                Browse sample catalogue <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="link" className="mt-3">
              <a
                href={whatsappUrl("Hello NOVI, I would like to request a quotation.")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                Talk to us on WhatsApp
              </a>
            </Button>
          </aside>
        </div>
      </section>
    </>
  );
}
