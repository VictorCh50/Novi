import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Headphones,
  MessageSquare,
  Search,
  ClipboardList,
  FileCheck2,
  PackageCheck,
  Truck,
  CircleCheck,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, images } from "@/lib/catalogue";
export function SolutionsSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section solutions-section">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR SOLUTIONS</span>
            <h2>
              One partner.
              <br />A world of possibilities.
            </h2>
          </div>
          <div>
            <p>
              From technology to everyday essentials, we bring
              <br className="desktop-break" /> your business requirements together.
            </p>
            <Button asChild variant="link">
              <Link to={full ? "/products" : "/solutions"}>
                {full ? "Browse product catalogue" : "Explore all solutions"} <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="solution-grid">
          {(full ? categories : categories.slice(0, 3)).map((c, i) => (
            <Link
              className="solution-card group"
              key={c.id}
              to="/products"
              search={{ category: c.id }}
            >
              <div className="solution-image">
                <img src={c.image} alt={c.title} loading="lazy" width={640} height={400} />
                <span className="image-index">0{i + 1}</span>
                <span className="image-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <span className="solution-explore">
                Explore solution <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function AboutSection() {
  return (
    <section className="section about-section">
      <div className="site-container about-grid">
        <div className="about-image">
          <img
            src={images.partnership}
            alt="Business professionals collaborating on sourcing requirements"
            width={960}
            height={680}
            loading="lazy"
          />
          <div className="about-image-label">
            OUR COMMITMENT <span>Your business. Our priority.</span>
          </div>
        </div>
        <div>
          <span className="eyebrow">MEET NOVI</span>
          <h2>
            More than a supplier.
            <br />A business partner.
          </h2>
          <p>
            NOVI Technology and General Supply Limited brings technology, procurement and essential
            business supplies together under one roof.
          </p>
          <p>
            Based in Dar es Salaam, we focus on reliable sourcing, quality-conscious products and
            responsive service — helping businesses and institutions concentrate on what matters
            most.
          </p>
          <Button asChild variant="outline" size="lg">
            <Link to="/about">
              Discover NOVI <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
export function WhySection() {
  const benefits = [
    {
      icon: Layers,
      title: "Multiple categories",
      text: "Your diverse requirements, brought together.",
    },
    {
      icon: ShieldCheck,
      title: "Reliable sourcing",
      text: "A quality-conscious approach to every request.",
    },
    {
      icon: Headphones,
      title: "Customer-first service",
      text: "Responsive communication. Personal attention.",
    },
    {
      icon: SlidersHorizontal,
      title: "Flexible procurement",
      text: "Sourcing shaped around your business.",
    },
    {
      icon: CircleCheck,
      title: "Quality-conscious sourcing",
      text: "Thoughtful product selection for your needs.",
    },
    {
      icon: MessageSquare,
      title: "Responsive communication",
      text: "Clear conversations, from inquiry to delivery.",
    },
  ];
  return (
    <section className="section why-section">
      <div className="site-container">
        <span className="eyebrow">THE NOVI DIFFERENCE</span>
        <h2>A better way to supply your business.</h2>
        <div className="benefit-grid">
          {benefits.map((b) => (
            <div key={b.title}>
              <span className="benefit-icon">
                <b.icon size={28} />
              </span>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProcessSection() {
  const steps = [
    { title: "Request", text: "Tell us what you need.", icon: ClipboardList },
    { title: "Source", text: "We find suitable products.", icon: Search },
    { title: "Quote", text: "Review your tailored quotation.", icon: FileCheck2 },
    { title: "Fulfil", text: "We coordinate your order.", icon: PackageCheck },
    { title: "Deliver", text: "Your requirements, delivered.", icon: Truck },
  ];
  return (
    <section className="section process-section">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PROCUREMENT, SIMPLIFIED</span>
            <h2>From requirement to reality.</h2>
          </div>
          <p>
            A clear process. A single point of contact.
            <br />
            Less complexity for your business.
          </p>
        </div>
        <div className="process-grid">
          {steps.map((s, i) => (
            <div key={s.title}>
              <div className="process-top">
                <span className="process-icon">
                  <s.icon size={25} />
                </span>
                <span>0{i + 1}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function QuoteBand() {
  return (
    <section className="quote-band">
      <div className="site-container">
        <div>
          <span className="eyebrow">LET’S MOVE YOUR BUSINESS FORWARD</span>
          <h2>What does your business need?</h2>
          <p>Share your requirements. We’ll take it from there.</p>
        </div>
        <Button asChild variant="hero" size="lg">
          <Link to="/quote">
            Request a quote <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="site-container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
