import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Plus, ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { categories, filterProducts, pageHead, whatsappUrl, type Product } from "@/lib/catalogue";
import { PageIntro } from "@/components/novi/sections";
import { useInquiry } from "@/components/novi/inquiry-context";
export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () =>
    pageHead(
      "Product catalogue",
      "Browse sample technology equipment and business supplies. Build a product inquiry list and request a tailored NOVI quotation.",
    ),
  component: Products,
});
function Products() {
  const { category = "all" } = Route.useSearch();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const [added, setAdded] = useState("");
  const { items, add } = useInquiry();
  const results = filterProducts(query, category);
  function addProduct(p: Product) {
    add(p);
    setAdded(p.id);
  }
  return (
    <>
      <PageIntro
        eyebrow="PRODUCT CATALOGUE"
        title="Find what your business needs."
        description="Explore our supply categories and bring your requirements together in one quotation request."
      />
      <section className="section">
        <div className="site-container">
          <div className="catalogue-toolbar">
            <label className="search-field">
              <Search size={18} />
              <input
                type="search"
                aria-label="Search products"
                placeholder="Search products or requirements…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <Button asChild variant="outline">
              <Link to="/quote">
                Inquiry list ({items.length}) <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="category-tabs" aria-label="Product categories">
            {[{ id: "all", title: "All categories" }, ...categories].map((c) => (
              <Button
                key={c.id}
                size="sm"
                variant={category === c.id ? "default" : "outline"}
                aria-pressed={category === c.id}
                onClick={() => navigate({ to: "/products", search: { category: c.id } })}
              >
                {c.title}
              </Button>
            ))}
          </div>
          <div className="catalogue-notice">
            Sample catalogue — images are illustrative. Actual models, specifications, availability
            and terms will be confirmed in your quotation.
          </div>
          <div className="product-grid">
            {results.map((p) => (
              <article className="product-card" key={p.id}>
                <img
                  src={p.image}
                  alt={`${p.name} category illustration`}
                  width={640}
                  height={400}
                  loading="lazy"
                />
                <div className="product-card-body">
                  <span className="sample-label">SAMPLE PRODUCT</span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="product-actions">
                    <Button size="sm" onClick={() => addProduct(p)}>
                      <Plus />
                      {added === p.id ? "Added to inquiry" : "Add to inquiry"}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setSelected(p)}>
                      View details <ArrowUpRight />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {results.length === 0 && (
            <div className="py-12 text-center">
              <h3>No matching products</h3>
              <p>Try a different search, or send us your specific requirements.</p>
              <Button
                onClick={() => {
                  setQuery("");
                  navigate({ to: "/products", search: { category: "all" } });
                }}
                variant="outline"
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>Sample product — category illustration only.</DialogDescription>
              </DialogHeader>
              <img
                src={selected.image}
                alt={`${selected.name} illustration`}
                className="w-full rounded-sm"
                width={640}
                height={400}
              />
              <p className="text-sm leading-relaxed text-muted-foreground">
                {selected.description} Actual product specifications, availability, price and
                warranty terms have not been published.
              </p>
              <Button
                onClick={() => {
                  addProduct(selected);
                  setSelected(null);
                }}
              >
                <Plus />
                Add to inquiry list
              </Button>
              <Button asChild variant="outline">
                <a
                  href={whatsappUrl(
                    `Hello NOVI, I would like to inquire about ${selected.name}. Please help me with product options and a quotation.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle />
                  Inquire on WhatsApp
                </a>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
