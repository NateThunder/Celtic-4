"use client";

import Image from "next/image";
import { useState } from "react";
import type { GigSlide } from "./media-kit-data";
import styles from "./media-kit.module.css";

type Props = {
  slides: GigSlide[];
  dir: string;
};

const VERSIONS = [
  { key: "file", label: "Slide", alt: "Announcement slide" },
  { key: "qrFile", label: "With QR code", alt: "Announcement slide with ticket QR code" },
  { key: "posterFile", label: "Poster", alt: "Poster with ticket QR code" },
] as const;

function SlideCard({ slide, dir }: { slide: GigSlide; dir: string }) {
  const [version, setVersion] = useState(0);
  const current = VERSIONS[version];
  const file = slide[current.key];
  const isPoster = current.key === "posterFile";

  return (
    <li className={styles.photoCard}>
      <a
        className={`${styles.photoFrame} ${styles.slideFrame}`}
        href={`${dir}/slides/${file}`}
        target="_blank"
        rel="noopener"
        aria-label={`Open full size: ${current.alt}, ${slide.caption}`}
      >
        <Image
          key={file}
          src={`${dir}/slides/thumbs/${file}`}
          alt={`${current.alt}: ${slide.alt}`}
          width={isPoster ? 662 : 960}
          height={isPoster ? 960 : 540}
          className={`${styles.photo} ${isPoster ? styles.posterImage : ""}`}
        />
      </a>
      <div className={styles.versionToggle} role="group" aria-label={`Version for ${slide.caption}`}>
        {VERSIONS.map((item, index) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={index === version}
            onClick={() => setVersion(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.photoMeta}>
        <p className={styles.caption}>{slide.caption}</p>
        <a
          className={styles.downloadLink}
          href={`${dir}/slides/${file}`}
          download
          aria-label={`Download ${current.alt.toLowerCase()}: ${slide.caption}`}
        >
          Download
        </a>
      </div>
    </li>
  );
}

export default function GigSlides({ slides, dir }: Props) {
  return (
    <ul className={`${styles.photoGrid} ${styles.slideGrid}`}>
      {slides.map((slide) => (
        <SlideCard key={slide.file} slide={slide} dir={dir} />
      ))}
    </ul>
  );
}
