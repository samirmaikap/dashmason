# Page numbers

Free, and in this project: Soft, Sheet, Two-tone and Nest. Paid, from https://dashmason.com: Folders, Waves, Headline, Days, Slide, Ruler and Corner.

Eleven designs for the bar under a long list. All take the same props, so you change the design by changing one import.

- `PageNumbersFolders`: folder tabs that hang from the list. The page you are on stands in front.
- `PageNumbersWaves`: one bar of soft waves. What you have seen is deep, what comes is pale.
- `PageNumbersNest`: the page you are on lies inside what you have seen, and that lies inside the whole list.
- `PageNumbersHeadline`: "25 to 36 of 142" in large, and the pages to the left and right in small.
- `PageNumbersDays`: the bar is a week. Press Tuesday and you are at Tuesday.
- `PageNumbersSlide`: one bar as long as the list. Pull the light piece to where you want to be.
- `PageNumbersRuler`: a ruler with the order numbers on it.
- `PageNumbersCorner`: one sheet with a turned corner. Press the corner for the next page.
- `PageNumbersSoft`: soft keys, and the page you are on in a round pill.
- `PageNumbersSheet`: the numbers are the foot of the list's own sheet.
- `PageNumbersTwoTone`: blocks of colour, and the page you are on is white with a deep edge.

## Use it

Copy `theme.css` and this folder into your project, and load `theme.css` once.

```tsx
import { PageNumbersFolders } from './page-numbers/folders';

const [page, setPage] = useState(1);

<PageNumbersFolders
  title="Orders"
  total={142}
  pageSize={12}
  value={page}
  onChange={async (next) => { await loadOrders(next); setPage(next); }}
>
  <YourList page={page} />
</PageNumbersFolders>;
```

With `value` the bar moves when your page says so. With `defaultValue` it moves at once, and the entries follow. In both, a promise from `onChange` makes it show that the page loads, or that it did not and can be tried again.

Your own colour: set `--ui-brand` on `<html>`, or on any element that also carries `data-theme`. Dark: `data-theme="dark"`.

What each design needs beside `theme.css`:

| Design | Files |
| --- | --- |
| Folders | `folders.tsx`, `folders.css`, and the shared files |
| Waves | `waves.tsx`, and the shared files |
| Nest | `nest.tsx`, `nest.css`, and the shared files |
| Headline | `headline.tsx`, `headline.css`, and the shared files |
| Days | `days.tsx`, `days.css`, and the shared files |
| Slide | `slide.tsx`, `slide.css`, and the shared files |
| Ruler | `ruler.tsx`, `ruler.css`, and the shared files |
| Corner | `corner.tsx`, `corner.css`, and the shared files |
| Soft | `soft.tsx`, `soft.css`, `everyday.tsx`, `everyday.css`, `shared.tsx` |
| Sheet | `sheet.tsx`, `sheet.css`, `everyday.tsx`, `everyday.css`, `shared.tsx` |
| Two-tone | `two-tone.tsx`, `two-tone.css`, `everyday.tsx`, `everyday.css`, `shared.tsx` |

The shared files of the first eight are `bar.tsx`, `bar.css`, `parts.tsx` and `shared.tsx`. The files that begin with `demo` or `check` are not needed in your project.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `total` | `number` | required | How many entries the whole list has. |
| `pageSize` | `number` | `10` | Entries on one page. |
| `value` | `number` | none | The page you are on, when your page keeps it. The first one is 1. |
| `defaultValue` | `number` | `1` | The page at the start, when the bar keeps it by itself. |
| `onChange` | `(page) => void \| Promise` | none | Runs when the reader turns to a page. A promise that fails shows "Try again", and that asks for the same page. Only the last press counts. |
| `loading` | `boolean` | from the promise | For a page that keeps track of loading by itself. |
| `error` | `string` | from the promise | What went wrong, such as "Page 3 did not load". Soft, Sheet and Two-tone print it. The others only say "Try again", and a screen reader hears all of it. |
| `more` | `boolean` | `false` | "Show 12 more" in place of pages. `value` is then how many pages are on the screen. Not in Soft, Sheet and Two-tone. |
| `days` | `{ date, count }[]` | none | Only for Days: how many entries came on each day of the whole list, in its order. Dates are ISO strings such as `2026-12-19`. Without it the parts are pages. |
| `numberAt` | `(place) => number` | the place | Only for Ruler: the order number at a place. The first place is 1. |
| `title` | `string` | none | A heading. With a title or with `children` the bar gets a card around it. |
| `children` | `ReactNode` | none | The entries of the page. They turn pale while the next ones load. |
| `label` | `string` | `Pages` | The name of the bar for a screen reader. |
| `locale` | `string` | `en-US` | The language and habits for numbers and dates. |
| `labels` | `Partial<Labels>` | English | Every word that the bar adds to yours. |

## Words

`labels` takes `count(total, printed)`, `all(count)`, `range(from, to)`, `shortRange(from, to)`, `of(total)`, `page(page, range)`, `pages(from, to)`, `allPages`, `onPage`, `previous`, `next`, `first`, `last`, `goTo`, `before(count)`, `after(count)`, `more(count)`, `left(count)`, `number(printed)`, `loading`, `failed(page)`, `notLoaded`, `retry` and `shortRetry`. The English ones are in `shared.tsx`. "142 orders" is `count: (n, printed) => (n === 1 ? '1 order' : `${printed} orders`)`.

## Many pages

- Folders, Waves, Nest, Days and Ruler put pages that find no room into groups such as "1–118". A group opens the list of its pages, and with more than 60 pages that list opens a second one.
- Headline and Corner open the list of all pages from the middle.
- Soft, Sheet and Two-tone always show the first and the last page, and from 21 pages on a field for the number of a page.
- One page alone is a line that says "All 8 orders".

## Keyboard

Tab goes through the parts of the bar. In an open list the arrow keys, Home and End move, and Escape closes it. The bar of Slide is a real slider: the arrow keys turn one page.

## What fits

340 px and more. Under 600 px (Soft, Sheet and Two-tone: under 552 px) the words Previous and Next become arrows. Very large lists are fine: ten million entries were tested.

## What it can not do

- It does not load, cut or sort your list. It says which page is wanted, and you hand in the entries of that page.
- It does not write the page into the address, and its parts are buttons, not links. A search engine does not follow them.
- It has no choice for how many entries stand on a page.
- Days needs all days of the list from you, also those whose entries you have not loaded.
- `more` counts in whole pages.
- No layout for languages that run from right to left.
- It needs a browser from the second half of 2024 or later, because of `light-dark()` and `popover`.
- Tested on Linux in Chrome, in Firefox and in WebKit, the engine of Safari. Not tested in Safari itself. React 18 was not tested.
