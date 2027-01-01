# Accordion

Free, and in this project: Soft, Sheet, Two-tone and Nest. Paid, from https://dashmason.com: Ball, Barrel, Swirl, Arch, Gallery, Folders, Waves, Shelf, Pocket, Stack and Corner.

Fifteen designs for a card with sections, where one section is open. All take the same props, so you change the design by changing one import.

- `AccordionBall`: the open section is the large sheet, and the closed ones wait as one ball in its corner. The one you press changes places with the sheet.
- `AccordionBarrel`: one round column of slabs. The one you press grows, and those above it lift off.
- `AccordionSwirl`: blades round one point. Press one, and the swirl turns until it is the wide one.
- `AccordionArch`: stones make one arch over one room. The stone you press opens into the room and puts its answer there.
- `AccordionGallery`: every answer hangs on the wall in large letters. The one you press grows into the panel beside it.
- `AccordionFolders`: a file drawer. The folder you open comes to the front of its tab.
- `AccordionWaves`: no boxes. Each section is a layer, and the open one swells.
- `AccordionNest`: each section sits inside the one before it. Opening makes room between two walls.
- `AccordionShelf`: closed sections stand like book spines. The open one is the book in your hands.
- `AccordionPocket`: each edge dips to hold its own button, so you always see where to press.
- `AccordionStack`: a pile of sheets with the open one in front. The further away, the further back.
- `AccordionCorner`: four corners of one square. The open one takes the room, the others stay readable.
- `AccordionSoft`: every section is a soft block. The open one is outlined.
- `AccordionSheet`: one sheet. The open section comes forward with its text.
- `AccordionTwoTone`: the name in a block of colour, joined to its answer and its text.

## Use it

Copy `theme.css` and this folder into your project, and load `theme.css` once.

```tsx
import { AccordionWaves } from './accordion/waves';

<AccordionWaves
  title="Order #4827"
  note="Aiko Tanaka"
  items={[
    { value: 'payment', label: 'Payment', detail: '$312.40', state: 'done', rows: [{ label: 'Total', value: '$312.40', total: true }] },
    { value: 'note', label: 'Note', detail: 'Gift', message: 'Please leave out the receipt.' },
    { value: 'delivery', label: 'Delivery', detail: 'Needs a label', state: 'todo', content: <Address />, action: { label: 'Create label', onClick: createLabel } },
  ]}
/>;
```

Your own colour: set `--ui-brand` on `<html>`, or on any element that also has `data-theme`. Dark: `data-theme="dark"`.

What each design needs beside `theme.css`:

| Design | Files |
| --- | --- |
| Soft, Sheet, Two-tone | its own `.tsx` and `.css`, `everyday.tsx`, `everyday.css`, `shared.tsx` |
| Ball, Barrel, Swirl | its own `.tsx` and `.css`, `gliding.tsx`, `gliding.css`, `drawn.tsx`, `drawn.css`, `shapes.ts`, `shared.tsx` |
| Waves | its own `.tsx` and `.css`, `drawn.tsx`, `drawn.css`, `shapes.ts`, `shared.tsx` |
| the eight others | the same as Waves |

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | required | The heading of the card. |
| `items` | `AccordionItem[]` | required | The sections, in order. |
| `note` | `string` | none | A short line beside the heading. |
| `open` | `string` | none | The open section, when you keep it yourself. Then change it in `onOpenChange`. |
| `defaultOpen` | `string` | the first section | The section that is open at the start. |
| `onOpenChange` | `(value: string) => void` | none | Called with the `value` of the section that somebody opens. |
| `labels` | `{ empty?: string }` | `Nothing here` | The words for a card without sections. |

## Props of one section

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | required | What `open` and `onOpenChange` call this section. |
| `label` | `string` | required | The name of the section. |
| `detail` | `string` | none | The main fact, which a closed section still shows. In Ball, Barrel, Swirl, Arch and Gallery it stands large when the section is open. |
| `state` | `'done' \| 'todo'` | none | `todo` turns the section pale in the drawn designs, and gives it a colour of its own in Ball, Barrel and Swirl. `done` gives it a tick in Soft, Sheet and Two-tone. |
| `message` | `string` | none | One sentence that stands large. |
| `rows` | `{ label, value, total? }[]` | none | Names and values, one pair under the other. `total` lets a row stand out. Ball, Barrel, Swirl, Arch and Gallery leave a total away that is the same as `detail`. Ball, Barrel and Swirl write a label that ends in `× 2` with the 2 in front. |
| `content` | `ReactNode` | none | Anything else that belongs in the section. |
| `action` | `{ label, onClick?, done? }` | none | The one thing to do. With `done` the words stand there without a button. |

The text of a section is `message`, `rows`, `content` and `action`, in this order. In Ball, Barrel and Swirl `content` stands before `message`. Use the ones you need.

## How much room a card needs

| Design | Narrowest card | Sections |
| --- | --- | --- |
| Barrel | 300 px | three or more |
| Gallery | 300 px | three to six |
| Soft, Sheet, Two-tone | 340 px | any number |
| Folders, Waves, Nest, Pocket, Stack | 380 px | up to six |
| Ball, Swirl | 440 px | three to five |
| Arch | 440 px | three to six |
| Corner | 440 px | made for four. Two, three, five and six work too |
| Shelf | 480 px, with five sections 540, with six 600 | up to six |

## Good to know

- One section is always open, and the card keeps room for the longest text. So nothing under the card moves when somebody opens another section.
- With the keyboard: Tab goes from section to section, Enter or Space opens one. The up and down arrow keys, Home and End move between the sections. In Ball, Swirl, Arch, Gallery, Shelf and Corner left and right work too.
- All sections are rendered, also the closed ones. Give a section that is slow to make its `content` only when its `value` is open.
- A name or a fact that does not fit ends in dots, and pointing at it shows both in full. The name is written in full before the fact. Soft, Sheet and Two-tone always show everything.
- In Ball, Barrel and Swirl the colour of a closed section goes by its place in `items`. Only `todo` has a colour of its own.
- In Ball the pressed section and the open one change places, so the closed ones do not stay in the order of `items`. With the keyboard and in a screen reader the order stays.
- After `onClick` of an action change the item: `state: 'done'`, a new `detail`, and `action: { label: 'Label made', done: true }`.
- For questions and answers `label` and `content` are enough. Soft, Sheet, Waves, Nest, Pocket and Stack have the most room for a long question.
- The card is drawn on the server for a width of 480 px, and drawn again for the real width before you see it move. It can also start hidden.

## What it cannot do

- Two sections cannot be open at the same time, and all closed is not possible either.
- No section that is switched off.
- It needs a browser with `light-dark()`, relative colours and `:has()`: Chrome 123, Safari 17.5, Firefox 128 or newer. Where a browser cannot slide a path, the shapes change at once. Ball, Barrel and Swirl glide in every one of them.
