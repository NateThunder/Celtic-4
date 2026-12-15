"use client";

import { useEffect, useState } from "react";
import { CONSENT_KEY, updateConsent, type ConsentChoice } from "../lib/analytics";
import styles from "./consentBanner.module.css";

// A small bar, not a wall: analytics stay off until the visitor says yes.
export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {
      stored = null;
    }
    if (stored === "granted" || stored === "denied") return;
    // A moment after load, so it never competes with the page's first paint.
    const timer = window.setTimeout(() => setShow(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!show) return null;

  const choose = (choice: ConsentChoice) => {
    updateConsent(choice);
    setShow(false);
  };

  return (
    <div className={styles.banner} role="region" aria-label="Cookie choice">
      <p className={styles.text}>
        Can we use analytics cookies to see how the site is used? Nothing is shared for ads.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.decline} onClick={() => choose("denied")}>
          No thanks
        </button>
        <button type="button" className={styles.accept} onClick={() => choose("granted")}>
          Accept
        </button>
      </div>
    </div>
  );
}
