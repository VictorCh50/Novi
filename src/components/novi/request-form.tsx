import { useState, type FormEvent } from "react";
import { Plus, Trash2, ArrowUpRight, Download, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInquiry } from "./inquiry-context";
import { whatsappUrl } from "@/lib/catalogue";
export function RequestForm({ contact = false }: { contact?: boolean }) {
  const { items, add, update, remove } = useInquiry();
  const [draft, setDraft] = useState("");
  const [custom, setCustom] = useState("");
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      contact ? "NOVI business inquiry" : "NOVI quotation request",
      ...["Name", "Company", "Email", "Phone", "Delivery location"].map(
        (k) => `${k}: ${String(data.get(k) || "Not specified")}`,
      ),
      ...items.map((i) => `Product: ${i.name} | Quantity: ${i.quantity}`),
      `Requirements: ${String(data.get("Requirements") || "")}`,
      `Quantity: ${String(data.get("Quantity") || "See product list")}`,
      `Additional notes: ${String(data.get("Notes") || "None")}`,
    ];
    setDraft(lines.join("\n"));
  }
  function download() {
    const blob = new Blob([draft], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "NOVI-inquiry.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <form onSubmit={prepare}>
      {!contact && (
        <div className="inquiry-list">
          <h3 className="mb-4 text-lg font-semibold">Your product requirements</h3>
          {items.map((i) => (
            <div className="inquiry-row" key={i.id}>
              <span>{i.name}</span>
              <input
                type="number"
                aria-label={`Quantity for ${i.name}`}
                min={1}
                step={1}
                value={i.quantity}
                onChange={(e) => update(i.id, Number(e.target.value))}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remove ${i.name}`}
                onClick={() => remove(i.id)}
              >
                <Trash2 />
              </Button>
            </div>
          ))}
          <div className="mt-4 flex gap-2">
            <input
              aria-label="Additional product name"
              placeholder="Add a product or requirement"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              className="min-w-0 flex-1 rounded-sm border border-border px-3 text-sm"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (custom.trim()) {
                  add({ id: `custom-${Date.now()}`, name: custom.trim() });
                  setCustom("");
                  setDraft("");
                }
              }}
              disabled={!custom.trim()}
            >
              <Plus />
              Add
            </Button>
          </div>
        </div>
      )}
      <div className="form-grid">
        {[
          { name: "Name", type: "text", required: true },
          { name: "Company", type: "text", required: false },
          { name: "Email", type: "email", required: true },
          { name: "Phone", type: "tel", required: true },
        ].map((f) => (
          <label className="field" key={f.name}>
            {f.name}
            {f.required ? " *" : ""}
            <input
              name={f.name}
              type={f.type}
              required={f.required}
              autoComplete={
                f.name === "Name"
                  ? "name"
                  : f.name === "Company"
                    ? "organization"
                    : f.name === "Email"
                      ? "email"
                      : "tel"
              }
              onChange={() => setDraft("")}
            />
          </label>
        ))}
        {!contact && (
          <>
            <label className="field">
              Delivery location *
              <input name="Delivery location" required onChange={() => setDraft("")} />
            </label>
            <label className="field">
              Quantity
              <input
                name="Quantity"
                type="number"
                min={1}
                step={1}
                placeholder="Or specify per product above"
                onChange={() => setDraft("")}
              />
            </label>
          </>
        )}
        <label className="field full">
          {contact ? "Your message" : "Product requirements"} *
          <textarea
            name="Requirements"
            required
            placeholder={
              contact
                ? "Tell us how we can help your business."
                : "List your requirements, preferred products and specifications."
            }
            onChange={() => setDraft("")}
          />
        </label>
        <label className="field full">
          Additional notes
          <textarea
            name="Notes"
            placeholder="Anything else we should know?"
            onChange={() => setDraft("")}
          />
        </label>
      </div>
      <p className="form-note">
        Your details are used to prepare your inquiry. Send it to NOVI through WhatsApp in the next
        step. Nothing is sent automatically.
      </p>
      <Button type="submit" size="lg" className="mt-5">
        {contact ? "Prepare inquiry" : "Prepare quotation request"} <ArrowUpRight />
      </Button>
      {draft && (
        <div className="form-status" role="status">
          <strong>Your {contact ? "inquiry" : "quotation request"} is ready — not sent yet.</strong>
          <p>Review your request below, then send it to NOVI on WhatsApp.</p>
          <pre className="my-4 whitespace-pre-wrap break-words font-sans text-xs">{draft}</pre>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={whatsappUrl(draft)} target="_blank" rel="noreferrer">
                <MessageCircle />
                Send via WhatsApp <ArrowUpRight />
              </a>
            </Button>
            <Button type="button" variant="outline" onClick={download}>
              <Download />
              Download request
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
