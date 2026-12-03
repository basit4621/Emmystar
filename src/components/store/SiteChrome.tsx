import { Link } from "@tanstack/react-router";
import { MessageCircle, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";

import { CartDrawer } from "@/components/store/CartDrawer";
import { StarLogo } from "@/components/store/StarLogo";
import { useCart } from "@/hooks/useCart";
import { isValidSocialUrl, type Settings, type SocialPlatform } from "@/lib/store";

const NAV_LINKS = [
  { label: "Shop", category: undefined },
  { label: "iPhones", category: "iPhones" },
  { label: "Samsung", category: "Samsung" },
  { label: "Laptops", category: "Laptops" },
] as const;

const SOCIAL_LINKS: { platform: SocialPlatform; label: string }[] = [
  { platform: "facebook", label: "Facebook" },
  { platform: "instagram", label: "Instagram" },
  { platform: "tiktok", label: "TikTok" },
];

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.7" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M15.7 3h3.1c.2 1.8 1.2 3.2 3.2 3.8v3.1a8.3 8.3 0 0 1-3.2-1.1v6.5a6.1 6.1 0 1 1-6.1-6.1h.7v3.2h-.7a2.9 2.9 0 1 0 2.9 2.9V3Z" />
    </svg>
  );
}

export function SiteChrome({ settings, children }: { settings: Settings; children: ReactNode }) {
  const { count, setOpen } = useCart();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-card">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-4">
          <Link to="/" search={{ category: undefined }} className="flex min-w-0 items-center gap-2">
            <StarLogo className="h-6 w-6 shrink-0 text-accent" />
            <span className="truncate font-display text-lg font-bold">Emmy Star Gadgets</span>
          </Link>

          <nav className="ml-auto hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to="/"
                search={{ category: link.category }}
                hash="shop"
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="ml-auto flex shrink-0 items-center gap-2 rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary md:ml-0"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Order list</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">
              {count}
            </span>
          </button>
        </div>

        <nav className="flex items-center gap-4 overflow-x-auto border-t border-border px-4 py-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to="/"
              search={{ category: link.category }}
              hash="shop"
              className="whitespace-nowrap text-sm font-medium text-muted-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <StarLogo className="h-5 w-5 text-accent" />
              <span className="font-display text-lg font-bold">{settings.store_name}</span>
            </div>
            <p className="mt-2 max-w-sm text-sm opacity-80">{settings.tagline}</p>
          </div>
          <nav aria-label="Social media" className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ platform, label }) => {
              const url = settings[`${platform}_url`];
              if (!url || !isValidSocialUrl(url, platform)) return null;

              return (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Emmy Star Gadgets on ${label}`}
                  title={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-primary-foreground/30 transition-colors hover:bg-primary-foreground/10 focus-visible:outline-offset-4"
                >
                  <SocialIcon platform={platform} />
                </a>
              );
            })}
          </nav>
        </div>
      </footer>

      <a
        href={`https://wa.me/${settings.whatsapp_number}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Emmy Star on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex size-14 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg transition-transform hover:scale-105 hover:bg-success/90 focus-visible:outline-offset-4"
      >
        <MessageCircle className="size-7" aria-hidden="true" />
      </a>

      <CartDrawer settings={settings} />
    </div>
  );
}
