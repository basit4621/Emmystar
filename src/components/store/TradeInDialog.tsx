import { useState, type FormEvent, type ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { formatPrice, type Product, type Settings } from "@/lib/store";

type TradeInProduct = Pick<Product, "id" | "name" | "price" | "stock">;

type TradeInDialogProps = {
  settings: Pick<Settings, "store_name" | "whatsapp_number" | "currency_symbol">;
  products: TradeInProduct[];
  targetProduct?: TradeInProduct;
  triggerClassName: string;
  children: ReactNode;
};

export function TradeInDialog({
  settings,
  products,
  targetProduct,
  triggerClassName,
  children,
}: TradeInDialogProps) {
  const [open, setOpen] = useState(false);
  const availableProducts = products.filter((product) => product.stock > 0);
  const canStartInquiry = targetProduct
    ? targetProduct.stock > 0
    : availableProducts.length > 0;

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const device = String(formData.get("device") ?? "").trim();
    const storage = String(formData.get("storage") ?? "").trim();
    const condition = String(formData.get("condition") ?? "");
    const details = String(formData.get("details") ?? "").trim();
    const desiredProductId = String(formData.get("desiredProduct") ?? "");
    const desiredProduct = availableProducts.find((product) => product.id === desiredProductId);

    const message = [
      `Hello ${settings.store_name}, I would like to swap my phone.`,
      desiredProduct
        ? `Product I want: ${desiredProduct.name} (${formatPrice(desiredProduct.price, settings.currency_symbol)}).`
        : "I have not chosen a product yet.",
      `My phone: ${device}`,
      `Storage: ${storage}`,
      `Condition: ${condition}`,
      details ? `Damage or other details: ${details}` : "No other details provided.",
      "I understand the final trade-in value will be confirmed after inspection.",
    ].join("\n");

    const url = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          disabled={!canStartInquiry}
          className={`${triggerClassName} disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {children}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Swap your phone</DialogTitle>
          <DialogDescription>
            Tell us about your phone and choose what you want to swap it for. We will discuss the swap and any extra payment on WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitInquiry} className="space-y-4">
          <div>
            <label htmlFor="trade-in-device" className="block text-sm font-medium">
              Phone you have
            </label>
            <input
              id="trade-in-device"
              name="device"
              required
              maxLength={100}
              placeholder="For example, iPhone 12 Pro"
              className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="trade-in-storage" className="block text-sm font-medium">
              Storage
            </label>
            <input
              id="trade-in-storage"
              name="storage"
              required
              maxLength={40}
              placeholder="For example, 128GB"
              className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="trade-in-product" className="block text-sm font-medium">
              Phone or gadget you want
            </label>
            <select
              id="trade-in-product"
              name="desiredProduct"
              required={availableProducts.length > 0}
              defaultValue={targetProduct?.id ?? ""}
              className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
            >
              <option value="">Choose a product</option>
              {availableProducts.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} - {formatPrice(product.price, settings.currency_symbol)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="trade-in-condition" className="block text-sm font-medium">
              Condition
            </label>
            <select
              id="trade-in-condition"
              name="condition"
              required
              defaultValue=""
              className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
            >
              <option value="" disabled>
                Choose the closest match
              </option>
              <option value="Excellent - almost no marks">Excellent - almost no marks</option>
              <option value="Good - light signs of use">Good - light signs of use</option>
              <option value="Fair - visible wear or damage">Fair - visible wear or damage</option>
              <option value="Needs repair">Needs repair</option>
            </select>
          </div>

          <div>
            <label htmlFor="trade-in-details" className="block text-sm font-medium">
              Damage or other details <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="trade-in-details"
              name="details"
              maxLength={500}
              rows={3}
              placeholder="For example, cracked screen, battery condition, or included accessories"
              className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
            />
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            The final value is confirmed after inspection. Do not send passwords, serial numbers, or account details.
          </p>

          <button
            type="submit"
            className="w-full rounded-lg bg-success px-4 py-3 text-sm font-semibold text-success-foreground"
          >
            Continue to WhatsApp
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}