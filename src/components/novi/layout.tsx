import { Link, useLocation } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  MessageCircle,
  ListPlus,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/catalogue";
import { useSiteMotion } from "@/hooks/use-site-motion";
import { useInquiry } from "./inquiry-context";
const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/solutions", label: "Solutions" },
  { to: "/products", label: "Products" },
  { to: "/procurement", label: "Procurement" },
  { to: "/contact", label: "Contact" },
] as const;
export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="NOVI home">
      NOVI
      <span className="logo-mark" />
      <small>TECHNOLOGY & GENERAL SUPPLY</small>
    </Link>
  );
}
export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useSiteMotion(pathname);
  const { items } = useInquiry();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <span>One Workflow. Total Visibility.</span>
          <span>
            <MapPin size={12} /> Dar es Salaam, Tanzania <span className="utility-divider">|</span>
            <a
              href={whatsappUrl("Hello NOVI, I would like to make a business inquiry.")}
              target="_blank"
              rel="noreferrer"
            >
              Let’s talk <ArrowUpRight size={12} />
            </a>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Logo />
          <nav aria-label="Main navigation" className="desktop-nav">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className={pathname === n.to ? "active" : ""}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            {items.length > 0 && (
              <Button asChild variant="ghost" size="icon">
                <Link to="/quote" aria-label={`Inquiry list, ${items.length} products`}>
                  <ListPlus />
                  <span className="inquiry-count">{items.length}</span>
                </Link>
              </Button>
            )}
            <Button asChild className="header-quote">
              <Link to="/quote">
                Request a quote <ArrowUpRight />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <Link to="/quote" onClick={() => setOpen(false)}>
              Request a quote <ArrowUpRight size={16} />
            </Link>
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="site-container footer-grid">
          <div>
            <Logo />
            <p>
              Technology. Procurement. Possibilities.
              <br />
              Your reliable partner for the products
              <br />
              and supplies that move business forward.
            </p>
          </div>
          <div>
            <h3>Explore NOVI</h3>
            {nav.slice(1).map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Our expertise</h3>
            <Link to="/products" search={{ category: "technology" }}>
              Technology & IT equipment
            </Link>
            <Link to="/products" search={{ category: "office" }}>
              Office & stationery
            </Link>
            <Link to="/products" search={{ category: "general" }}>
              General supplies
            </Link>
            <Link to="/procurement">Procurement & sourcing</Link>
          </div>
          <div>
            <h3>Let’s connect</h3>
            <span>Dar es Salaam, Tanzania</span>
            <a
              href={whatsappUrl("Hello NOVI, I would like to discuss my requirements.")}
              target="_blank"
              rel="noreferrer"
            >
              +255 762 786 682 <ArrowUpRight size={14} />
            </a>
            <Link to="/contact">
              Business inquiries <ArrowRight size={14} />
            </Link>
            <div className="socials">
              <span
                title="LinkedIn — profile to be provided"
                aria-label="LinkedIn profile not yet provided"
              >
                <Linkedin size={17} />
              </span>
              <span
                title="Instagram — profile to be provided"
                aria-label="Instagram profile not yet provided"
              >
                <Instagram size={17} />
              </span>
            </div>
          </div>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} NOVI Technology and General Supply Limited.</span>
          <span>Built for business. Committed to you.</span>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={whatsappUrl("Hello NOVI, I would like to make an inquiry.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with NOVI on WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    </>
  );
}
