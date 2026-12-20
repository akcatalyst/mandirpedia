// =================================================================
// SHARE PAGE API — talks to Rails backend /api/v1/share_pages/:token
// Server components hit Rails directly (internal address); the browser
// goes through the Next.js rewrite proxy at /api/*.
// =================================================================

const INTERNAL_RAILS_URL = process.env.INTERNAL_API_URL || "http://127.0.0.1:3001";

function apiBase(): string {
  if (typeof window === "undefined") {
    // Server-side (RSC/SSR): talk to Rails directly, bypassing the Next.js proxy.
    return `${process.env.NEXT_PUBLIC_API_URL || INTERNAL_RAILS_URL}/api/v1`;
  }
  // Browser: always go through the same-origin Next.js rewrite proxy.
  return "/api/v1";
}

export interface SharePageApp {
  slug: string;
  name: string;
  description: string | null;
  category: string | null;
  logo_url: string | null;
  images: string[];
  featured: boolean;
  cta_text: string;
  click_url: string;
  has_android: boolean;
  has_ios: boolean;
  android_click_url: string;
  ios_click_url: string;
  has_whatsapp_channel?: boolean;
  whatsapp_click_url?: string;
}

export interface SharePageData {
  token: string;
  title: string;
  subtitle: string | null;
  hero_image_url: string | null;
  logo_url: string | null;
  cta_text: string | null;
  background_settings: Record<string, unknown>;
  platform: string | null;
  campaign: string | null;
  apps: SharePageApp[];
}

export async function fetchSharePage(token: string): Promise<SharePageData | null> {
  const res = await fetch(`${apiBase()}/share_pages/${encodeURIComponent(token)}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()) as SharePageData;
}

export async function recordVisit(
  token: string,
  params: {
    visitor_id: string;
    referrer?: string;
    utm_source?: string | null;
    utm_medium?: string | null;
    utm_campaign?: string | null;
    utm_content?: string | null;
    utm_term?: string | null;
    referral_code?: string | null;
  }
) {
  const body = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) body.set(key, value);
  });

  try {
    await fetch(`/api/v1/share_pages/${encodeURIComponent(token)}/visits`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      keepalive: true,
    });
  } catch {
    // Tracking must never block the visitor from viewing/using the page.
  }
}

const VISITOR_ID_KEY = "chc_share_visitor_id";

export function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    const id = crypto.randomUUID();
    window.localStorage.setItem(VISITOR_ID_KEY, id);
    return id;
  } catch {
    // localStorage unavailable (private browsing, blocked) — fall back to a
    // session-only id so the page still functions, just without persistence.
    return crypto.randomUUID();
  }
}
