"use client";

import React, { useEffect, useState } from "react";
import { SharePageData, getOrCreateVisitorId, recordVisit } from "@/lib/sharePageApi";

function paramOrNull(params: URLSearchParams, key: string): string | null {
  return params.get(key);
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function SharePageView({ page }: { page: SharePageData }) {
  const [visitorId, setVisitorId] = useState<string | null>(null);

  useEffect(() => {
    const id = getOrCreateVisitorId();
    setVisitorId(id);

    const params = new URLSearchParams(window.location.search);
    recordVisit(page.token, {
      visitor_id: id,
      referrer: document.referrer || undefined,
      utm_source: paramOrNull(params, "utm_source"),
      utm_medium: paramOrNull(params, "utm_medium"),
      utm_campaign: paramOrNull(params, "utm_campaign"),
      utm_content: paramOrNull(params, "utm_content"),
      utm_term: paramOrNull(params, "utm_term"),
      referral_code: paramOrNull(params, "ref") || paramOrNull(params, "referral_code"),
      // eslint-disable-next-line react-hooks/exhaustive-deps
    });
  }, [page.token]);

  const clickHref = (baseUrl: string) => {
    if (!visitorId) return baseUrl;
    const sep = baseUrl.includes("?") ? "&" : "?";
    return `${baseUrl}${sep}visitor_id=${encodeURIComponent(visitorId)}`;
  };

  /**
   * Determine the primary click URL for a card:
   * - If only Android  → android_click_url
   * - If only iOS      → ios_click_url
   * - If both          → android_click_url (fallback; badges handle individual links)
   * - Otherwise        → click_url
   */
  const primaryHref = (app: (typeof page.apps)[number]) => {
    if (app.has_android && !app.has_ios) return clickHref(app.android_click_url);
    if (app.has_ios && !app.has_android) return clickHref(app.ios_click_url);
    if (app.has_android && app.has_ios) return clickHref(app.android_click_url);
    return clickHref(app.click_url);
  };

  return (
    <main className="min-h-screen bg-white dark:bg-darkmode pb-20">
      {/* Header */}
      <div
        className="pt-24 pb-16 px-4"
        style={
          page.hero_image_url
            ? {
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.75)), url(${page.hero_image_url})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div className="container mx-auto max-w-4xl text-center">
          {page.logo_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={page.logo_url}
              alt=""
              className="mx-auto mb-6 h-16 w-16 rounded-2xl object-cover shadow-lg"
            />
          )}
          <h1
            className={`text-3xl md:text-5xl font-extrabold mb-4 ${
              page.hero_image_url ? "text-white" : "text-black dark:text-white"
            }`}
          >
            {page.title}
          </h1>
          {page.subtitle && (
            <p
              className={`text-lg max-w-2xl mx-auto ${
                page.hero_image_url ? "text-slate-100" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {page.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* App Cards */}
      <div className="container mx-auto max-w-6xl px-4 mt-12">
        {page.apps.length === 0 ? (
          <p className="text-center text-slate-500 dark:text-slate-400">
            No apps are currently available on this page.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {page.apps.map((app) => (
              /**
               * Entire card is a focusable, clickable link.
               * Badge links (Google Play / App Store) sit on top via z-10
               * so they capture their own click independently.
               */
              <a
                key={app.slug}
                href={primaryHref(app)}
                aria-label={app.name}
                className="group relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-shadow duration-300 flex flex-col overflow-hidden"
              >
                {app.images?.[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={app.images[0]}
                    alt={app.name}
                    className="w-full h-40 object-cover"
                  />
                )}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    {app.logo_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={app.logo_url}
                        alt=""
                        className="h-10 w-10 rounded-xl object-cover"
                      />
                    )}
                    <div>
                      <h3 className="font-bold text-lg text-black dark:text-white">{app.name}</h3>
                      {app.category && (
                        <span className="text-xs text-primary font-medium">{app.category}</span>
                      )}
                    </div>
                  </div>

                  {app.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 flex-1">
                      {app.description}
                    </p>
                  )}

                  {app.has_android || app.has_ios ? (
                    /* Store badges — centred, each badge is its own link on top of card link */
                    <div className="mt-auto flex flex-wrap items-center justify-center gap-3 relative z-10">
                      {app.has_android && (
                        <a
                          href={clickHref(app.android_click_url)}
                          aria-label="Get it on Google Play"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/images/badges/google-play.png"
                            alt="Get it on Google Play"
                            className="h-11 w-auto"
                          />
                        </a>
                      )}
                      {app.has_ios && (
                        <a
                          href={clickHref(app.ios_click_url)}
                          aria-label="Download on the App Store"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/images/badges/app-store.svg"
                            alt="Download on the App Store"
                            className="h-11 w-auto"
                          />
                        </a>
                      )}
                    </div>
                  ) : (
                    /* Generic CTA — visually styled, but the outer <a> handles navigation */
                    <span
                      className="mt-auto inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white group-hover:opacity-90 transition-opacity"
                      aria-hidden="true"
                    >
                      {app.cta_text || "Open App"}
                    </span>
                  )}

                  {app.has_whatsapp_channel && app.whatsapp_click_url && (
                    /* Join the app's WhatsApp Channel: its own link, on top of the card link */
                    <a
                      href={clickHref(app.whatsapp_click_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="relative z-10 mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1ebe5b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 transition-colors"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Join WhatsApp Channel
                    </a>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
