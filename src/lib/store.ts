import { supabase } from "@/integrations/supabase/client";
import categoryIphonesImage from "@/assets/iphone-product-photo.jpg";
import categorySamsungImage from "@/assets/cat-samsung.jpg";
import categoryLaptopsImage from "@/assets/cat-laptops.jpg";
import categoryAccessoriesImage from "@/assets/trust-store.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  image_url: string | null;
  created_at: string;
};

const PRODUCT_IMAGE_SEPARATOR = "||";

export function parseProductImages(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(PRODUCT_IMAGE_SEPARATOR)
    .map((imageUrl) => imageUrl.trim())
    .filter(Boolean);
}

export function serializeProductImages(value: string[]): string | null {
  const cleaned = value.map((imageUrl) => imageUrl.trim()).filter(Boolean);
  return cleaned.length ? cleaned.join(PRODUCT_IMAGE_SEPARATOR) : null;
}

export type Settings = {
  id: number;
  store_name: string;
  tagline: string;
  whatsapp_number: string;
  currency_symbol: string;
  facebook_url: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
};

export type SocialPlatform = "facebook" | "instagram" | "tiktok";

const SOCIAL_DOMAINS: Record<SocialPlatform, string> = {
  facebook: "facebook.com",
  instagram: "instagram.com",
  tiktok: "tiktok.com",
};

export function isValidSocialUrl(value: string, platform: SocialPlatform) {
  if (!value.trim()) return true;

  try {
    const url = new URL(value.trim());
    const domain = SOCIAL_DOMAINS[platform];
    return (
      url.protocol === "https:" && (url.hostname === domain || url.hostname.endsWith(`.${domain}`))
    );
  } catch {
    return false;
  }
}

export type OrderStatus = "new" | "contacted" | "completed" | "cancelled";

export type OrderLine = {
  product_id: string;
  name: string;
  quantity: number;
  unit_price: number;
};

export type StoreOrder = {
  id: string;
  created_at: string;
  customer_name: string;
  customer_phone: string;
  items: OrderLine[];
  total: number;
  currency_symbol: string;
  status: OrderStatus;
};

export const DEFAULT_WHATSAPP_NUMBER = "2348108361022";
export const LEGACY_WHATSAPP_PLACEHOLDER = "2348012345678";

const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  iPhones: categoryIphonesImage,
  Samsung: categorySamsungImage,
  Laptops: categoryLaptopsImage,
  Accessories: categoryAccessoriesImage,
};

export function getProductImage(product: Pick<Product, "image_url" | "category">) {
  const imageUrl = parseProductImages(product.image_url)[0];
  if (imageUrl && !imageUrl.startsWith("/__l5e/assets-v1/")) {
    return { src: imageUrl, isFallback: false };
  }

  return {
    src: CATEGORY_FALLBACK_IMAGES[product.category] ?? categoryAccessoriesImage,
    isFallback: true,
  };
}

export function getProductImages(product: Pick<Product, "image_url" | "category">) {
  const images = parseProductImages(product.image_url).filter(
    (imageUrl) => imageUrl && !imageUrl.startsWith("/__l5e/assets-v1/"),
  );

  return images.length > 0
    ? images
    : [CATEGORY_FALLBACK_IMAGES[product.category] ?? categoryAccessoriesImage];
}

export const CATEGORIES = ["iPhones", "Samsung", "Laptops", "Accessories"];

export function normalizeCurrencySymbol(symbol: string | null | undefined) {
  const normalized = symbol?.trim();
  if (!normalized) return "₦";

  const lower = normalized.toLowerCase();
  if (["₦", "ngn", "naira", "naria"].includes(lower)) return "₦";

  return normalized;
}

export function formatPrice(value: number, symbol = "₦") {
  return `${normalizeCurrencySymbol(symbol)}${value.toLocaleString("en-NG")}`;
}

export const productsQuery = {
  queryKey: ["products"],
  queryFn: async (): Promise<Product[]> => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data as Product[];
  },
};

export const settingsQuery = {
  queryKey: ["settings"],
  queryFn: async (): Promise<Settings> => {
    const { data, error } = await supabase.from("settings").select("*").eq("id", 1).maybeSingle();
    if (error) throw error;
    if (data) {
      const settings = data as Settings;
      return {
        ...settings,
        currency_symbol: normalizeCurrencySymbol(settings.currency_symbol),
        whatsapp_number:
          settings.whatsapp_number === LEGACY_WHATSAPP_PLACEHOLDER
            ? DEFAULT_WHATSAPP_NUMBER
            : settings.whatsapp_number,
      };
    }

    return {
      id: 1,
      store_name: "Emmy Star",
      tagline: "Tested and verified gadgets",
      whatsapp_number: DEFAULT_WHATSAPP_NUMBER,
      currency_symbol: "₦",
      facebook_url: null,
      instagram_url: null,
      tiktok_url: null,
    };
  },
};

export const ordersQuery = {
  queryKey: ["orders"],
  queryFn: async (): Promise<StoreOrder[]> => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data as unknown as StoreOrder[];
  },
};
