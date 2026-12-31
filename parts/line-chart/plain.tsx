'use client';

import { widthOf } from './drawing';
import { Figure, Gap, Title } from './shared';
import type { LineChart } from './shared';
import './plain.css';

/** What Chips, Contours, Tube, Horn, Folders, Nest, Corner, Lake, Curtain and Stairs share: plain words above the drawing and plain times under it. */

type Piece = { chart: LineChart };

/** The title, and at the right how far the main line is ahead. */
export function Head({ chart }: Piece) {
  return (
    <header className="line-head">
      <Title chart={chart} />
      <Gap chart={chart} />
    </header>
  );
}

/** Both values side by side, or one above the other if they are too long for that. `width` is the room for them. */
export function Figures({ chart, width }: Piece & { width?: number }) {
  return (
    <div className="line-figures" data-stacked={isTooLong(chart, width) || undefined}>
      <Figure chart={chart} line="main" />
      <Figure chart={chart} line="other" />
    </div>
  );
}

/** At the smallest sizes of plain.css (22 and 16 px, where digits are a little narrower than in the labels), with 14 px between them. */
export function isTooLong({ longest: { main, other }, size }: LineChart, width = size.width) {
  return (widthOf(main) * 20 + widthOf(other) * 15) / 14 + 14 > width;
}

/** The time still to come. */
export function Ahead({ chart: { rows, end } }: Piece) {
  const { x = 0, half = 0 } = rows[end] ?? {};
  return end < rows.length - 1 && <i className="line-ahead" style={{ left: `${x + half}%` }} />;
}
