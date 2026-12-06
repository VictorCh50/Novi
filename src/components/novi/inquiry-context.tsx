import { createContext, useContext, useState, type ReactNode } from "react";
import { addInquiryItem, type InquiryItem, type Product } from "@/lib/catalogue";
const InquiryContext = createContext<{
  items: InquiryItem[];
  add: (p: Pick<Product, "id" | "name">) => void;
  update: (id: string, quantity: number) => void;
  remove: (id: string) => void;
} | null>(null);
export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>([]);
  return (
    <InquiryContext.Provider
      value={{
        items,
        add: (p) => setItems((v) => addInquiryItem(v, p)),
        update: (id, quantity) =>
          setItems((v) =>
            v.map((i) =>
              i.id === id ? { ...i, quantity: Math.max(1, Math.floor(quantity) || 1) } : i,
            ),
          ),
        remove: (id) => setItems((v) => v.filter((i) => i.id !== id)),
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}
export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) throw new Error("InquiryProvider is required");
  return context;
}
