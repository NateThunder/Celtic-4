"use client";

import Image from "next/image";
import type { KeyboardEvent } from "react";
import { useRef, useState } from "react";
import type { MediaKitPhotoGroup } from "./media-kit-data";
import PhotoStack from "./PhotoStack";
import styles from "./media-kit.module.css";

type Props = {
  groups: MediaKitPhotoGroup[];
  dir: string;
};

// One tab per set of photos (the band, live, each member...). All panels are in the
// HTML so the photos are crawlable; only the active panel is shown, so the hidden
// ones' lazy images never load until opened. The ZIP has every set.
export default function PhotoTabs({ groups, dir }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus = false) => {
    const next = (index + groups.length) % groups.length;
    setActive(next);
    const tab = tabRefs.current[next];
    tab?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    if (focus) tab?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: groups.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key], true);
    }
  };

  return (
    <>
    {/* Phones: one swipeable carousel per set, stacked. Desktop: the tabs below. */}
    <div className={styles.stack}>
      {groups.map((group) => (
        <PhotoStack key={group.id} group={group} dir={dir} />
      ))}
    </div>
    <div className={styles.tabs}>
      <div className={styles.tabBar}>
        <button
          type="button"
          className={styles.tabArrow}
          onClick={() => select(active - 1)}
          aria-label="Previous set of photos"
        >
          <span aria-hidden="true">&#8249;</span>
        </button>
        <div
          className={styles.tabList}
          role="tablist"
          aria-label="Photo sets"
          onKeyDown={onKeyDown}
        >
          {groups.map((group, index) => (
            <button
              key={group.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`photos-tab-${group.id}`}
              aria-selected={index === active}
              aria-controls={`photos-panel-${group.id}`}
              tabIndex={index === active ? 0 : -1}
              className={styles.tab}
              onClick={() => select(index)}
            >
              {group.label}
              <span className={styles.tabCount}>{group.photos.length}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.tabArrow}
          onClick={() => select(active + 1)}
          aria-label="Next set of photos"
        >
          <span aria-hidden="true">&#8250;</span>
        </button>
      </div>

      {groups.map((group, index) => (
        <div
          key={group.id}
          id={`photos-panel-${group.id}`}
          role="tabpanel"
          aria-labelledby={`photos-tab-${group.id}`}
          hidden={index !== active}
          className={styles.tabPanel}
        >
          <ul className={styles.photoGrid}>
            {group.photos.map((photo) => {
              return (
                <li key={photo.file} className={styles.photoCard}>
                  <a
                    className={styles.photoFrame}
                    href={`${dir}/photos/${photo.file}`}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Open full-size photo: ${photo.alt}`}
                  >
                    <Image
                      src={`${dir}/thumbs/${photo.file}`}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      className={styles.photo}
                      // Square and portrait shots are cropped to 3:2; keep faces in frame.
                      style={photo.height >= photo.width ? { objectPosition: "center 25%" } : undefined}
                    />
                  </a>
                  <div className={styles.photoMeta}>
                    <p className={styles.caption}>{photo.caption}</p>
                    <a
                      className={styles.downloadLink}
                      href={`${dir}/photos/${photo.file}`}
                      download
                      aria-label={`Download ${photo.alt} (${photo.file})`}
                    >
                      Download
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
    </>
  );
}
