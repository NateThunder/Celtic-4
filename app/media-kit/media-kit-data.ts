// Everything a promoter needs to talk about Celtic Worship, in one place.
// Photos and gig slides are listed in media-kit-photos.json. To swap a photo: put a
// 2400px JPEG in public/media-kit/photos, an 800px copy in public/media-kit/thumbs
// (same file name), update the JSON, then rebuild the zip with:
//   python3 scripts/build-media-kit-zip.py

import text from "./media-kit-text.json";
import photos from "./media-kit-photos.json";

export const MEDIA_KIT_DIR = "/media-kit";
export const MEDIA_KIT_ZIP = `${MEDIA_KIT_DIR}/celtic-worship-media-kit.zip`;
export const PRESS_EMAIL = "info@celticworship.co.uk";

export type MediaKitPhoto = {
  file: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
};

export type MediaKitPhotoGroup = {
  id: string;
  label: string;
  photos: MediaKitPhoto[];
};

export type GigSlide = {
  /** Plain 1920 x 1080 slide. */
  file: string;
  /** Same slide with a QR code that goes straight to tickets. */
  qrFile: string;
  /** Portrait poster with a ticket QR code, for newsletters and noticeboards. */
  posterFile: string;
  /** Gig date (YYYY-MM-DD). The slide is hidden once this day has passed. */
  date: string;
  caption: string;
  alt: string;
};

export const MEDIA_KIT_PHOTO_GROUPS: MediaKitPhotoGroup[] = photos.photoGroups;
export const MEDIA_KIT_PHOTO_COUNT = MEDIA_KIT_PHOTO_GROUPS.reduce(
  (total, group) => total + group.photos.length,
  0,
);
export const GIG_SLIDES: GigSlide[] = photos.gigSlides;

export const MEDIA_KIT_LOGOS = [
  { name: "celtic-worship-wordmark-white", label: "White, for dark backgrounds", tone: "dark" },
  { name: "celtic-worship-wordmark-black", label: "Black, for light backgrounds", tone: "light" },
] as const;

export const SHORT_BIO: string = text.shortBio;
export const LONG_BIO: string[] = text.longBio;
export const USAGE_DO: string[] = text.usageDo;
export const USAGE_DONT: string[] = text.usageDont;

/** Today's date in the UK as YYYY-MM-DD, so slides drop off the day after the gig. */
export function todayInUk(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function upcomingGigSlides(today: string = todayInUk()): GigSlide[] {
  return GIG_SLIDES.filter((slide) => slide.date >= today);
}
