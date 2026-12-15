"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { useEffect } from "react";
import { GTM_ID, TICKET_EVENT_DATE, pushEvent } from "../lib/analytics";
import ConsentBanner from "./ConsentBanner";

const TICKET_HOSTS = ["ticketmaster.co.uk", "ticketmaster.com", "livenation.co.uk", "eventsforchrist.nl"];

function isTicketLink(url: URL) {
  return TICKET_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
}

function label(el: Element) {
  return (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100);
}

// One listener for the whole site, so new links and banners are tracked without
// touching each component:
//   ticket_click   any link to a ticket seller (the Ticketmaster click is the conversion)
//   banner_click   anything inside an element with data-banner-id
//   file_download  media kit and press kit downloads
export default function Analytics() {
  useEffect(() => {
    if (!GTM_ID) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest) return;

      const banner = target.closest<HTMLElement>("[data-banner-id]");
      if (banner) {
        pushEvent({
          event: "banner_click",
          banner_id: banner.dataset.bannerId,
          banner_name: banner.dataset.bannerName || banner.dataset.bannerId,
          link_text: label(banner),
          page_path: window.location.pathname,
        });
      }

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      let url: URL;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (isTicketLink(url)) {
        pushEvent({
          event: "ticket_click",
          link_url: url.href,
          link_domain: url.hostname,
          link_text: label(link),
          placement: banner?.dataset.bannerId || link.closest("[data-track-area]")?.getAttribute("data-track-area") || "page",
          event_date: url.href.includes("17-12-2026") ? TICKET_EVENT_DATE : undefined,
          page_path: window.location.pathname,
        });
        return;
      }

      if (url.origin === window.location.origin && /\.(pdf|zip|jpe?g|png|svg)$/i.test(url.pathname) && (link.hasAttribute("download") || /^\/(media-kit|epk)\//.test(url.pathname))) {
        pushEvent({
          event: "file_download",
          file_name: url.pathname.split("/").pop(),
          file_extension: url.pathname.split(".").pop()?.toLowerCase(),
          link_url: url.pathname,
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GTM_ID) return null;
  return (
    <>
      <GoogleTagManager gtmId={GTM_ID} />
      <ConsentBanner />
    </>
  );
}
