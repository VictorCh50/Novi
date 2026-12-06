import { ClientOnly, createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  ShieldCheck,
  Layers,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { images, pageHead, SLIDE_INTERVAL } from "@/lib/catalogue";
import {
  AboutSection,
  SolutionsSection,
  WhySection,
  ProcessSection,
  QuoteBand,
} from "@/components/novi/sections";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Technology, procurement & general supply",
      "NOVI is your reliable partner for technology equipment, procurement and business supplies in Dar es Salaam, Tanzania.",
    ),
  component: Index,
});
const TechnologyScene = lazy(() => import("@/components/novi/technology-scene"));
const slides = [
  {
    label: "TECHNOLOGY THAT WORKS FOR YOU",
    title: "Technology That Moves Business Forward.",
    description:
      "Reliable IT equipment and technology solutions designed to empower modern businesses and organizations.",
    cta: "Explore technology",
    to: "/products",
    image: images.technology,
  },
  {
    label: "ESSENTIALS FOR EVERY WORKPLACE",
    title: "Everything Your Business Needs.",
    description:
      "Simplifying the sourcing of essential products for offices, workplaces and organizations.",
    cta: "Explore supplies",
    to: "/solutions",
    image: images.supplies,
  },
  {
    label: "ONE PARTNER. LESS COMPLEXITY.",
    title: "Simplifying Procurement.",
    description: "One trusted partner for sourcing, procurement and business supply requirements.",
    cta: "Request a quote",
    to: "/quote",
    image: images.procurement,
  },
  {
    label: "SOLUTIONS WITH YOUR BUSINESS IN MIND",
    title: "Built Around Your Business Needs.",
    description:
      "Flexible, reliable and customer-focused supply solutions to support your business operations.",
    cta: "Explore our solutions",
    to: "/solutions",
    image: images.corporate,
  },
  {
    label: "A PARTNERSHIP THAT GOES FURTHER",
    title: "Your Business. Our Commitment.",
    description:
      "Reliable sourcing, quality products and responsive service for businesses and institutions.",
    cta: "Contact NOVI",
    to: "/contact",
    image: images.partnership,
  },
] as const;
function Index() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const remaining = useRef(SLIDE_INTERVAL);
  const previous = useRef(active);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (previous.current !== active) {
      remaining.current = SLIDE_INTERVAL;
      previous.current = active;
    }
    if (hover || paused || reduced) return;
    const started = performance.now();
    const timer = setTimeout(() => setActive((v) => (v + 1) % slides.length), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - started));
    };
  }, [hover, paused, reduced, active]);
  return (
    <>
      <section
        className={`hero ${active === 0 ? "hero-showcase" : ""}`}
        aria-roledescription="carousel"
        aria-label="NOVI business solutions"
        data-paused={hover || paused || reduced}
        style={{ "--slide-duration": `${SLIDE_INTERVAL}ms` } as React.CSSProperties}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocusCapture={() => setHover(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHover(false);
        }}
      >
        {slides.map((s, i) => {
          const copy: ReactNode = (
            <>
              <span className="hero-eyebrow">{s.label}</span>
              {i === 0 ? (
                <>
                  <span className="showcase-brand">
                    NOVI<span>.</span>
                  </span>
                  <h1>{s.title}</h1>
                </>
              ) : (
                <h2 className="hero-headline">{s.title}</h2>
              )}
              <p>{s.description}</p>
              <div className="hero-ctas">
                <Button asChild variant={i === 0 ? "showcase" : "hero"}>
                  <Link to={s.to} search={s.to === "/products" ? { category: "technology" } : {}}>
                    {s.cta} <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant={i === 0 ? "showcaseOutline" : "heroOutline"}>
                  <Link to="/quote">
                    Request a quote <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </>
          );
          return (
            <div
              className={`hero-slide ${i === active ? "is-active" : ""}`}
              key={s.title}
              aria-hidden={i !== active}
              inert={i !== active}
            >
              <div className="hero-background">
                {i === 0 ? (
                  <ClientOnly fallback={<div className="scene-fallback" />}>
                    <Suspense fallback={<div className="scene-fallback" />}>
                      <TechnologyScene />
                    </Suspense>
                  </ClientOnly>
                ) : (
                  <img
                    src={s.image}
                    alt={s.label.toLowerCase()}
                    width={1920}
                    height={1088}
                    loading="lazy"
                  />
                )}
              </div>
              {i === 0 && (
                <>
                  <span className="showcase-wordmark" aria-hidden="true">
                    NOVI
                  </span>
                  <span className="showcase-product-label">
                    TECHNOLOGY & IT EQUIPMENT <span>01 — THE NOVI COLLECTION</span>
                  </span>
                </>
              )}
              <div className="site-container hero-content">
                {/* Slide 1 sits its copy on a frosted-glass panel over the 3D scene. */}
                {i === 0 ? <div className="showcase-glass">{copy}</div> : copy}
              </div>
            </div>
          );
        })}
        <div className="site-container hero-bottom">
          <div className="hero-pagination">
            <div className="hero-count">
              0{active + 1} <span>/ 05</span>
            </div>
            <div className="hero-dots">
              {slides.map((s, i) => (
                <Button
                  key={`${s.title}-${active}`}
                  variant="heroIcon"
                  className={`slide-dot ${i === active ? "selected" : ""}`}
                  aria-label={`Go to slide ${i + 1}: ${s.title}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  {i === active && <span className="slide-progress" aria-hidden="true" />}
                </Button>
              ))}
            </div>
            <Button
              variant="heroIcon"
              size="icon"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={13} /> : <Pause size={13} />}
            </Button>
          </div>
          <span className="hero-caption">YOUR BUSINESS. OUR COMMITMENT.</span>
          <div className="hero-arrows">
            <Button
              variant="heroIcon"
              size="icon"
              aria-label="Previous slide"
              onClick={() => setActive((v) => (v + 4) % 5)}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="heroIcon"
              size="icon"
              aria-label="Next slide"
              onClick={() => setActive((v) => (v + 1) % 5)}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <div className="site-container trust-inner">
          <span className="trust-label">BUILT AROUND YOUR BUSINESS</span>
          <div className="trust-item">
            <ShieldCheck size={21} />
            Reliable sourcing
          </div>
          <div className="trust-item">
            <Layers size={21} />
            Multiple supply categories
          </div>
          <div className="trust-item">
            <Headphones size={21} />
            Customer-focused service
          </div>
        </div>
      </div>
      <SolutionsSection />
      <AboutSection />
      <WhySection />
      <ProcessSection />
      <QuoteBand />
    </>
  );
}
