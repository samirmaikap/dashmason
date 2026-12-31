import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

/** How wide a text is, measured in its own letter size. All digits count as equally wide, unless the design sets them otherwise. */
export type Letters = (text: string, weight?: number, isTabular?: boolean) => number;

/** On the server, and until the letters have arrived. */
const guess: Letters = (text) => text.length * 0.53;

/** In a column all digits are as wide as each other, and often narrower than a 0 in a word. In Figtree that is less than this much, and the sizes are made with it. */
const SPARE = 0.018;

/** How wide a digit is in a column. The canvas has no word for it, so the page says it. */
function columnDigit(element: HTMLElement, fontFamily: string, weight: number) {
  const ruler = document.createElement('span');
  ruler.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font:${weight} 100px ${fontFamily};font-variant-numeric:tabular-nums;letter-spacing:0`;
  ruler.textContent = '0000000000';
  element.append(ruler);
  const width = ruler.offsetWidth / 1000;
  ruler.remove();
  return width || 1;
}

export function useLetters(element: RefObject<HTMLElement | null>) {
  const [letters, setLetters] = useState<Letters>(() => guess);

  useEffect(() => {
    const pen = document.createElement('canvas').getContext('2d');
    const measure = () => {
      if (!pen || !element.current) return;
      const { fontFamily } = getComputedStyle(element.current);
      const digits = new Map([500, 600, 700].map((weight) => [weight, columnDigit(element.current!, fontFamily, weight) + SPARE]));
      setLetters(() => (text: string, weight = 600, isTabular = true) => {
        pen.font = `${weight} 100px ${fontFamily}`;
        const wide = (text: string) => pen.measureText(text).width / 100;
        if (!isTabular) return wide(text);
        const zero = wide('0');
        const digit = Math.min(zero, digits.get(weight) ?? zero);
        const column = wide(text.replace(/\d/g, '0')) - (zero - digit) * (text.match(/\d/g)?.length ?? 0);
        // In a field the browser sets no columns, and there a text can be the wider one
        return Math.max(column, wide(text));
      });
    };
    measure();
    document.fonts.addEventListener('loadingdone', measure);
    return () => document.fonts.removeEventListener('loadingdone', measure);
  }, [element]);

  return letters;
}

/** The width of an element. The server draws with the assumed one. */
export function useWidth(element: RefObject<HTMLElement | null>, assumed: number) {
  const [width, setWidth] = useState(assumed);

  useEffect(() => {
    if (!element.current) return;
    const observer = new ResizeObserver(([entry]) => {
      // In a closed tab nothing has a width. The last one stays
      if (entry?.contentRect.width) setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [element]);

  return width;
}

/** How wide a text is at a size of 1 px. */
export type Wide = (text: string) => number;

/** The size at which an answer fits its room, and how much of the room it takes. */
export type Fit = { size: number; lineHeight: number; lines: number; width: number };

type Room = {
  width: number;
  height: number;
  /** The sizes to try, from the largest. */
  sizes: number[];
  lineHeight: number;
  /** The text may run over several lines. */
  wraps: boolean;
  /** The smallest size at which one line is better than two larger ones. */
  single: number;
};

/** The largest letters at which a text fits its room. */
export function fit(wide: Wide, text: string, { width, height, sizes, lineHeight, wraps, single }: Room): Fit {
  const linesAt = (size: number) => (wraps ? countLines(text, (width - 2) / size, wide) : 1);
  const isRight = (size: number) => (wraps ? linesAt(size) * size * lineHeight <= height + 1 && hasWholeWords(text, (width - 2) / size, wide) : wide(text) * size <= width - 3);
  const size = (wraps && sizes.find((size) => size >= single && linesAt(size) === 1 && isRight(size))) || sizes.find(isRight) || Math.min(...sizes);
  return { size, lineHeight, lines: Math.min(linesAt(size), Math.max(1, Math.floor((height + 1) / size / lineHeight))), width };
}

/** The narrowest width that keeps a text on so many lines. So they are about as long as each other, and no word stands alone. */
export function even(wide: Wide, text: string, size: number, width: number, lines: number) {
  const isSame = (width: number) => hasWholeWords(text, width / size, wide) && countLines(text, width / size, wide) === lines;
  let [narrow, enough] = [width / 2, width - 4];
  if (lines < 2 || !isSame(enough)) return width;
  for (let step = 0; step < 8; step++) {
    const middle = (narrow + enough) / 2;
    if (isSame(middle)) enough = middle;
    else narrow = middle;
  }
  return enough + 4;
}

/** A line ends at a space or a hyphen. */
const wordsOf = (text: string) => text.split(/(?<= |-(?!\d))/);
export const hasWholeWords = (text: string, room: number, wide: Wide) => wordsOf(text).every((word) => wide(word.trimEnd()) <= room);

/** How many lines a text takes. A line ends inside a word only when the word is longer than the line. */
export function countLines(text: string, room: number, wide: Wide) {
  let lines = 1;
  let used = 0;
  for (const word of wordsOf(text)) {
    if (used && used + wide(word.trimEnd()) > room) {
      lines += 1;
      used = 0;
    }
    used += wide(word);
    while (used > room && wide(word) > room) {
      lines += 1;
      used -= room;
    }
  }
  return lines;
}
