export interface Photo {
  /** Put the file in public/photos/ and write '/photos/name.jpg'. Same-origin keeps the dither working. */
  src: string;
  alt: string;
  /** Exposure-style caption: 'Southampton · 2026 · 35mm'. */
  caption?: string;
  mode?: 'bayer' | 'halftone';
  tone?: 'ink' | 'safelight' | 'cyan';
  width?: number;
  height?: number;
}

/** Empty for now: the Darkroom page shows placeholder frames until photos are added here. */
export const photos: Photo[] = [];
