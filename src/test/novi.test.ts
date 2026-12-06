import { describe, it, expect } from "vitest";
import {
  SLIDE_INTERVAL,
  whatsappUrl,
  filterProducts,
  addInquiryItem,
  products,
} from "@/lib/catalogue";
describe("NOVI inquiry rules", () => {
  it("rotates slides every five seconds", () => expect(SLIDE_INTERVAL).toBe(5000));
  it("uses the supplied Tanzanian WhatsApp number", () =>
    expect(whatsappUrl("Hello")).toBe("https://wa.me/255762786682?text=Hello"));
  it("searches products within the chosen category", () =>
    expect(filterProducts("laptop", "technology").map((p) => p.id)).toEqual(["laptop"]));
  it("excludes matching products from other categories", () =>
    expect(filterProducts("laptop", "office")).toEqual([]));
  it("does not list servers anywhere in the catalogue", () =>
    expect(
      products.filter((p) => /server/i.test(`${p.id} ${p.name} ${p.description}`)),
    ).toEqual([]));
  it("supports multiple products in one quotation", () =>
    expect(
      addInquiryItem([{ id: "laptop", name: "Business laptop", quantity: 1 }], {
        id: "printer",
        name: "Office printing equipment",
      }),
    ).toEqual([
      { id: "laptop", name: "Business laptop", quantity: 1 },
      { id: "printer", name: "Office printing equipment", quantity: 1 },
    ]));
  it("increments quantity when adding the same product", () =>
    expect(
      addInquiryItem([{ id: "laptop", name: "Business laptop", quantity: 1 }], {
        id: "laptop",
        name: "Business laptop",
      }),
    ).toEqual([{ id: "laptop", name: "Business laptop", quantity: 2 }]));
});
