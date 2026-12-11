"use client";

import React, { useEffect, useState } from "react";
import { SharePageData, getOrCreateVisitorId, recordVisit } from "@/lib/sharePageApi";

function paramOrNull(params: URLSearchParams, key: string): string | null {
  return params.get(key);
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
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
