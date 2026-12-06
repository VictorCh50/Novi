import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, MapPin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead, whatsappUrl } from "@/lib/catalogue";
import { PageIntro } from "@/components/novi/sections";
import { RequestForm } from "@/components/novi/request-form";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact NOVI",
      "Contact NOVI in Dar es Salaam for business inquiries, technology sourcing, procurement and quotation requests.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="CONTACT NOVI"
        title="Let’s talk business."
        description="A product inquiry, a sourcing challenge or your next procurement project — we’re ready to discuss your requirements."
      />
      <section className="section">
        <div className="site-container form-layout">
          <RequestForm contact />
          <aside className="form-sidebar contact-info">
            <div>
              <MapPin className="mb-3 text-primary" size={23} />
              <h3>Our location</h3>
              <p>Dar es Salaam, Tanzania</p>
              <p>Street address to be provided.</p>
            </div>
            <div>
              <MessageCircle className="mb-3 text-primary" size={23} />
              <h3>WhatsApp Business</h3>
              <p>+255 762 786 682</p>
              <Button asChild variant="outline" className="mt-4">
                <a
                  href={whatsappUrl("Hello NOVI, I would like to make a business inquiry.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat with NOVI <MessageCircle />
                </a>
              </Button>
            </div>
            <div>
              <Mail className="mb-3 text-primary" size={23} />
              <h3>Email</h3>
              <p>Business email to be provided.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
