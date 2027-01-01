# Line chart

Free, and in this project: Soft, Sheet, Two-tone and Nest. Paid, from https://dashmason.com: Chips, Contours, Tube, Horn, Folders, Corner, Lake, Curtain and Stairs.

One line, or two to compare: today and yesterday, this year and last year. Thirteen designs with the same props, so you swap one for another by changing the import.

## Use it

```tsx
import '../theme.css';
import { LineSoft } from './soft'; // or LineSheet, LineTwoTone, LineChips, …

<LineSoft
  title="Revenue today"
  format="money" currency="USD" locale="en-US"
  series={{ name: 'Today', points: [{ x: '2026-12-23T00:00', y: 0 }, { x: '2026-12-23T02:00', y: 410 }] }}
  compareWith={{ name: 'Yesterday', points: [{ x: '2026-12-22T00:00', y: 0 }, { x: '2026-12-22T02:00', y: 320 }] }}
/>
```

Copy the files of the design you want, and with every design `shared.tsx`, `shared.css`, `data.ts` and `drawing.ts`:

| Design | What it is | Its files |
| --- | --- | --- |
| `LineSoft` | A thick round line on a soft block. | `soft.tsx`, `soft.css` |
| `LineSheet` | Two lines on one sheet, the chosen time is a strip. | `sheet.tsx`, `sheet.css` |
| `LineTwoTone` | Each line is a block of colour. | `two-tone.tsx`, `two-tone.css` |
| `LineChips` | A pile of discs for every time. One disc is always the same round amount. | `chips.tsx`, `chips.css`, `plain.*` |
| `LineContours` | Land in layers, one for each of its `parts`. | `contours.tsx`, `contours.css`, `plain.*` |
| `LineTube` | Two round tubes, the main one open where it is now. | `tube.tsx`, `tube.css`, `plain.*` |
| `LineHorn` | Two horns, one in the other. Their width is the number. | `horn.tsx`, `horn.css`, `plain.*` |
| `LineFolders` | The lines are the tabs of a folder with the numbers on it. | `folders.tsx`, `folders.css`, `plain.*`, `sheets.*` |
| `LineNest` | Two shapes around one middle line. | `nest.tsx`, `nest.css`, `plain.*`, `sheets.*` |
| `LineCorner` | The drawing fills the card, the words stand in the free corner. | `corner.tsx`, `corner.css`, `plain.*`, `sheets.*` |
| `LineLake` | The main line above the times, the other one hangs below. | `lake.tsx`, `lake.css`, `plain.*`, `sheets.*` |
| `LineCurtain` | The main line is a curtain in front of the other one. | `curtain.tsx`, `plain.*`, `sheets.*` |
| `LineStairs` | Each line is a pile of steps. | `stairs.tsx`, `stairs.css`, `plain.*`, `sheets.*` |

`plain.*` and `sheets.*` are a `.tsx` and a `.css` each.

The chart is as wide as the box you put it in, from 340 px up. Set `--ui-brand` on the same element as `data-theme`, or on `:root`, and every colour follows.

## Props

| Prop | What it is | Without it |
| --- | --- | --- |
| `title` | The heading, also the name of the chart for screen readers. | required |
| `series` | The main line: `{ name, points: [{ x, y }] }`. `x` is an ISO date or time, `y` a number, or `null` for a gap. | required |
| `compareWith` | A second line of the same shape. Its first point is laid under the first point of `series`. | one line |
| `now` | Points of `series` after this time are not drawn. | the last point with a number |
| `format` | `'money'`, `'number'` or `'percent'`. Percent takes 82 for 82%. | `'number'` |
| `currency` | Three letters, such as `'EUR'`. Only for money. | `'USD'` |
| `locale` | How numbers and times are written, such as `'de-DE'`. | `'en-US'` |
| `timeZone` | The zone for times that end in `Z` or an offset. Other times are shown as you write them. | `'UTC'` |
| `parts` | Only Contours: what `series` is made of, `[{ name, share }]`, from the top layer down. The shares are set against each other, so 42 and 26 or 0.42 and 0.26 are the same. | one layer |
| `height` | Pixels from the lowest to the highest value. | 200, in a narrow box 170, Chips 265 |
| `labels` | Your own words, any of: `ahead`, `behind`, `same`, `notYet`, `noData`, `empty`, `time`, and for Stairs `by` and `stretch`. `{amount}` stands for the difference, `{time}`, `{from}` and `{to}` for times. Chips writes the amount large, above the other words, where `ahead` and `behind` begin with `{amount}`. | English |

Hours, days, weeks, months and years need no setting: the distance between the points decides how a time is written.

Pointing, tapping or the arrow keys read the value at a time. Home and End go to the first and the last one. Screen readers hear every value, and get all numbers as a table.

## What it cannot do

- More than two lines.
- Points of the two lines at different distances, such as hours against days. A point goes to the nearest moment within half a step, others get a moment of their own.
- A scale that does not begin at zero. Small changes of a large number look flat.
- Zooming, scrolling, or picking a range of time.
- Loading or error states.
- Names on the lines where nothing is free: a name is left out rather than laid over a line. The words above the drawing always have it.
- Two shapes that cross again and again (Two-tone): the second shape stays in front, and the edge of the main one is drawn over it.
- Chips works out what one disc stands for: 1, 2 or 5 with zeros, so that the tallest pile has 8 to 20 discs, and writes it at the top left. Fewer than 8 only where the numbers are whole and small, for half a parcel is no parcel.
- Chips shows one line as plain piles. With `compareWith` the lower part of a pile is what both lines have, and above it stands the difference, coral at the chosen time. The names of the lines stand only above the drawing.
- Chips has one pile for each point, all equally wide. A first point at zero gets no pile. From about 60 points on the discs are too narrow for their edges, and from about 150 on the coral of one pile is hard to see.
- While you look at a time to come, Chips keeps the last number and its difference in view. Screen readers hear "Not yet" for that time, as in the other designs.
- Amounts below zero in Nest and Horn: a shape cannot be thinner than nothing, so only the words above the drawing show them.
- More than five `parts` in Contours: the colours begin again.
- Contours gives every part the same share at all times. It does not know how the parts changed over the day.
- Corner needs a free corner at the top left. Where the lines come too close to the words, the words go above the drawing.
- Stairs shows a line that begins at zero as what came in from one point to the next, so its first step ends at the second point. Any other line has one step for each point.
- Two points at the same time: the last one counts. Points with a time that cannot be read are left out.
- Old browsers. It needs `light-dark()`, container queries and relative colours. Tested on Linux in Chrome, in Firefox and in WebKit, the engine of Safari. Not tested in Safari itself. Chips was tested in Chrome only.
- Text from right to left inside the drawing: time always runs from left to right.
