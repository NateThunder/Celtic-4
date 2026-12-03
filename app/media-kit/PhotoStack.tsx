"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { MediaKitPhotoGroup } from "./media-kit-data";
import styles from "./media-kit.module.css";

type Props = {
  group: MediaKitPhotoGroup;
  dir: string;
};

// Phone view of one photo set: a single frame with round arrows and swipe.
export default function PhotoStack({ group, dir }: Props) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const count = group.photos.length;
  const go = (step: number) => setIndex((current) => (current + step + count) % count);
  const photo = group.photos[index];

  return (
    <div className={styles.stackSet}>
      <div className={styles.stackHead}>
        <h3 className={styles.stackTitle}>{group.label}</h3>
        <span className={styles.stackCount} aria-live="polite">
          {index + 1} / {count}
        </span>
      </div>
      <div
        className={styles.stackFrame}
        onTouchStart={(event) => {
          start.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
        }}
        onTouchEnd={(event) => {
          if (!start.current) return;
          const dx = event.changedTouches[0].clientX - start.current.x;
          const dy = event.changedTouches[0].clientY - start.current.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <a href={`${dir}/photos/${photo.file}`} target="_blank" rel="noopener" aria-label={`Open full-size photo: ${photo.alt}`}>
          <Image
            key={photo.file}
            src={`${dir}/thumbs/${photo.file}`}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="100vw"
            className={styles.photo}
            style={photo.height >= photo.width ? { objectPosition: "center 25%" } : undefined}
          />
        </a>
        <button type="button" className={`${styles.stackArrow} ${styles.stackPrev}`} onClick={() => go(-1)} aria-label={`Previous photo in ${group.label}`}>
          <span aria-hidden="true">&#8249;</span>
        </button>
        <button type="button" className={`${styles.stackArrow} ${styles.stackNext}`} onClick={() => go(1)} aria-label={`Next photo in ${group.label}`}>
          <span aria-hidden="true">&#8250;</span>
        </button>
      </div>
      <div className={styles.photoMeta}>
        <p className={styles.caption}>{photo.caption}</p>
        <a className={styles.downloadLink} href={`${dir}/photos/${photo.file}`} download aria-label={`Download ${photo.alt} (${photo.file})`}>
          Download
        </a>
      </div>
    </div>
  );
}
