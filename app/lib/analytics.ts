// Website tracking: Google Tag Manager, with Google Analytics 4 set up inside GTM.
//
// GTM_ID is public (it appears in every page's HTML), so it lives here rather than in
// a SiteGround environment variable. Paste the container ID (GTM-XXXXXXX) below, or
// set NEXT_PUBLIC_GTM_ID at build time. While it is empty, no tracking loads at all.
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

/** Visitors' choice on the cookie banner, kept in localStorage. */
export const CONSENT_KEY = "cw-analytics-consent";
export type ConsentChoice = "granted" | "denied";

/** The 17 December O2 Academy show, sent with every ticket click. */
export const TICKET_EVENT_DATE = "2026-12-17";

type DataLayerEvent = Record<string, unknown> & { event: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function pushEvent(data: DataLayerEvent) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
}

/** Consent Mode v2: everything denied until the visitor accepts on the banner. */
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
`;

export function updateConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  window.gtag?.("consent", "update", { analytics_storage: choice });
  pushEvent({ event: choice === "granted" ? "consent_granted" : "consent_denied" });
}
