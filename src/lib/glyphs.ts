import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { create, type Font } from 'fontkit';

/**
 * Letters on the shell are drawn as outlines instead of text. Animating the size of hundreds of
 * letters as text forces a new layout on every frame, while outlines only need a new transform.
 * This module runs at build time only.
 */

const file = createRequire(import.meta.url).resolve(
  '@fontsource-variable/commissioner/files/commissioner-latin-full-normal.woff2',
);
const font = (create(readFileSync(file)) as Font).getVariation({ wght: 760, FLAR: 100, VOLM: 100 });

export interface Glyph {
  char: string;
  /** Outline in font units, with the y axis pointing up. */
  path: string;
}

const glyphOf = (char: string) => {
  const codePoint = char.codePointAt(0)!;
  if (!font.hasGlyphForCodePoint(codePoint)) {
    throw new Error(`Commissioner has no glyph for "${char}", which is used on the shell`);
  }
  return font.glyphForCodePoint(codePoint);
};

export function glyphsFor(labels: readonly string[]): Glyph[] {
  return [...new Set(labels.join(''))]
    .filter((char) => char.trim())
    .map((char) => ({ char, path: glyphOf(char).path.toSVG() }));
}

/** Advance widths of the letters in em. */
export function advancesOf(label: string): number[] {
  return [...label].map(
    (char) => Math.round((glyphOf(char).advanceWidth / font.unitsPerEm) * 1000) / 1000,
  );
}
