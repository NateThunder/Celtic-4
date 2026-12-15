import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { MEMBERS } from "../about/about-data";
import {
  LONG_BIO,
  MEDIA_KIT_DIR,
  MEDIA_KIT_LOGOS,
  MEDIA_KIT_PHOTO_COUNT,
  MEDIA_KIT_PHOTO_GROUPS,
  MEDIA_KIT_ZIP,
  PRESS_EMAIL,
  SHORT_BIO,
  USAGE_DO,
  USAGE_DONT,
  upcomingGigSlides,
} from "./media-kit-data";
import GigSlides from "./GigSlides";
import PhotoTabs from "./PhotoTabs";
import styles from "./media-kit.module.css";

// Re-check hourly so each gig slide drops off the day after its gig.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Media Kit | Celtic Worship",
  description:
    "Approved photos, logo and biography for promoters, press and partners working with Celtic Worship.",
  alternates: { canonical: "/media-kit" },
};

export default function MediaKitPage() {
  const gigSlides = upcomingGigSlides();

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className={styles.page}>
        <div className="home-events-noise" aria-hidden="true" />

        <section className={styles.hero} aria-labelledby="media-kit-title">
          <p className={styles.kicker}>For promoters, press &amp; partners</p>
          <h1 id="media-kit-title" className={styles.title}>
            Media Kit
          </h1>
          <div className={styles.rule} aria-hidden="true" />
          <p className={styles.intro}>
            Everything you need to promote Celtic Worship: approved photos, our logo and our
            biography. Please only use the images on this page.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={MEDIA_KIT_ZIP} download>
              Download everything (ZIP)
            </a>
            <a className={styles.textLink} href={`mailto:${PRESS_EMAIL}`}>
              {PRESS_EMAIL}
            </a>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="usage-title">
          <h2 id="usage-title" className={styles.heading}>
            Using our images
          </h2>
          <div className={styles.usageGrid}>
            <div className={styles.usageCard}>
              <h3 className={styles.usageTitle}>Please do</h3>
              <ul className={styles.list}>
                {USAGE_DO.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={`${styles.usageCard} ${styles.usageCardDont}`}>
              <h3 className={styles.usageTitle}>Please don&rsquo;t</h3>
              <ul className={styles.list}>
                {USAGE_DONT.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.note}>
            Need a larger file, a different shot or something approved? Email{" "}
            <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="photos-title">
          <h2 id="photos-title" className={styles.heading}>
            Photos
          </h2>
          <p className={styles.sectionIntro}>
            {MEDIA_KIT_PHOTO_COUNT} approved photos in {MEDIA_KIT_PHOTO_GROUPS.length} sets, 2400px on
            the long edge. Pick a set below, or get them all in the ZIP.
          </p>
          <PhotoTabs groups={MEDIA_KIT_PHOTO_GROUPS} dir={MEDIA_KIT_DIR} />
        </section>

        {gigSlides.length > 0 ? (
          <section className={styles.section} aria-labelledby="slides-title">
            <h2 id="slides-title" className={styles.heading}>
              Gig slides
            </h2>
            <p className={styles.sectionIntro}>
              Promoting one of our gigs at your church? Download a ready-made slide for your
              notices and encourage people to book together. Each gig comes as a plain slide, a slide
              with a QR code that goes straight to tickets, or the poster with a QR code for
              newsletters, noticeboards and social media.
            </p>
            <GigSlides slides={gigSlides} dir={MEDIA_KIT_DIR} />
          </section>
        ) : null}

        <section className={styles.section} aria-labelledby="logo-title">
          <h2 id="logo-title" className={styles.heading}>
            Logo
          </h2>
          <p className={styles.sectionIntro}>
            Vector (SVG) for print and large formats, transparent PNG for everything else.
          </p>
          <div className={styles.logoGrid}>
            {MEDIA_KIT_LOGOS.map((logo) => (
              <div key={logo.name} className={styles.logoCard}>
                <div
                  className={`${styles.logoPreview} ${
                    logo.tone === "light" ? styles.logoPreviewLight : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- vector logo shown as-is */}
                  <img
                    src={`${MEDIA_KIT_DIR}/logos/${logo.name}.svg`}
                    alt={`Celtic Worship logo in ${logo.label.toLowerCase()}`}
                  />
                </div>
                <div className={styles.photoMeta}>
                  <p className={styles.caption}>{logo.label}</p>
                  <div className={styles.downloadGroup}>
                    <a
                      className={styles.downloadLink}
                      href={`${MEDIA_KIT_DIR}/logos/${logo.name}.svg`}
                      download
                      aria-label={`Download ${logo.label.toLowerCase()} logo as SVG`}
                    >
                      SVG
                    </a>
                    <a
                      className={styles.downloadLink}
                      href={`${MEDIA_KIT_DIR}/logos/${logo.name}.png`}
                      download
                      aria-label={`Download ${logo.label.toLowerCase()} logo as PNG`}
                    >
                      PNG
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="bio-title">
          <h2 id="bio-title" className={styles.heading}>
            Biography
          </h2>
          <div className={styles.bioGrid}>
            <div>
              <h3 className={styles.subheading}>Short</h3>
              <p className={styles.bioText}>{SHORT_BIO}</p>
            </div>
            <div>
              <h3 className={styles.subheading}>Long</h3>
              {LONG_BIO.map((paragraph, index) => (
                <p key={index} className={styles.bioText}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <h3 className={styles.subheading}>Line-up</h3>
          <ul className={styles.members}>
            {MEMBERS.map((member) => (
              <li key={member.name}>
                <span className={styles.memberName}>{member.name}</span>
                <span className={styles.memberRole}>{member.instrument}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="epk-title">
          <div className={styles.epkPromo}>
            <p className={styles.epkKicker}>Press &amp; promoters</p>
            <h2 id="epk-title" className={styles.epkTitle}>
              Looking for our press kit?
            </h2>
            <p className={styles.epkText}>
              Our EPK has the numbers, live video, press quotes, tech rider and stage plot in one
              place.
            </p>
            <Link className={styles.primaryButton} href="/epk">
              Open the EPK &rarr;
            </Link>
          </div>
        </section>

        <section className={`${styles.section} ${styles.contact}`} aria-labelledby="contact-title">
          <h2 id="contact-title" className={styles.heading}>
            Bookings &amp; press
          </h2>
          <p className={styles.note}>
            <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a> &middot; Instagram{" "}
            <a href="https://www.instagram.com/celtic_worship" target="_blank" rel="noopener noreferrer">
              @celtic_worship
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}
