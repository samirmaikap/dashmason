# Board

Free, and in this project: Soft, Sheet and Two-tone. Paid, from https://dashmason.com: Bend, Shelf, Stream, Domes, Wallet, Arc and Index.

Ten designs of the same thing: work that moves from stage to stage, such as orders on their way out. People pull a card, press it, or use the keys. All ten take the same props, so you swap the design by changing one import. React 18 or 19, nothing else.

## Use it

1. Copy the files of one design from the table below, and `theme.css`, into your project.
2. Load `theme.css` once, set your colour and font there.
3. Write:

```tsx
import { BoardBend } from './board/bend';

<BoardBend
  title="Orders"
  stages={[{ value: 'new', label: 'New' }, { value: 'packed', label: 'Packed' }, { value: 'sent', label: 'Sent' }]}
  items={[
    { value: '4829', label: 'Lena Fischer', stage: 'new', amount: 86, note: '2 items', wait: '4 min' },
    { value: '4825', label: 'Priya Raman', stage: 'new', amount: 42, blocked: 'Payment failed' },
  ]}
  onChange={(value, move) => saveMove(move)}
/>
```

`move` says which card went where: `{ item, from, to, at }`. After a move the top says who is where now, with Undo. Undo calls `onChange` too.

## Props

| Prop | What it is |
|---|---|
| `title` | The heading. |
| `stages` | From left to right, up to seven: `value`, `label` and an `icon` that takes its colour from `currentColor`. Only Soft, Sheet and Two-tone show the icon. |
| `items` | The cards. See below. |
| `value`, `defaultValue` | For each stage the list of its cards, from top to bottom: `{ new: ['4829', '4825'], packed: [] }`. `value` steers from outside, `defaultValue` is only the start. Without them every card lies in its own `stage`. A card that no list names does too. |
| `onChange` | Gets the new lists, and the move. |
| `selected`, `defaultSelected`, `onSelect` | The card that is open and shows more, or `null`. |
| `onSolve` | Gets the `value` of a blocked card. With it, an open blocked card has a button that frees it. Take `blocked` off the item when you have saved that. |
| `locale`, `currency` | For the amounts. Default: `en-US` and `USD`. |
| `format` | Writes an amount your own way, such as `(hours) => hours + ' h'`. |
| `labels` | Your own words. All of them are in `defaultLabels` in `shared.ts`. Give at least `count`, such as `(n) => n + ' orders'`, or it says "cards". |

| Item | What it is |
|---|---|
| `value`, `label` | What `onChange` gets, and the name that people read. |
| `stage` | Where it lies at the start. |
| `amount` | A number. The board adds up each stage. |
| `short` | The name where there is little room. Default: the first word of `label`. |
| `note`, `wait`, `number` | A few words, how long it has been waiting, its number. The board shows them as you write them. |
| `late` | It waits too long. Its `wait` is bold, and the first card with it is pointed out. |
| `picture` | An `<img>` or an `<svg>`. Default: the initials. |
| `blocked` | Why it cannot go on. It can still go back. |

**Keys:** Tab goes to one card, the arrows, Home and End to the others. Space takes a card along, the arrows choose the place, Enter puts it down, Escape puts it back. Enter opens a card.

## Files

| Design | Files |
|---|---|
| Soft | `soft.tsx` `everyday.tsx` `shared.ts` `soft.css` `everyday.css` |
| Sheet | `sheet.tsx` `everyday.tsx` `shared.ts` `sheet.css` `everyday.css` |
| Two-tone | `two-tone.tsx` `everyday.tsx` `shared.ts` `two-tone.css` `everyday.css` |
| Bend | `bend.tsx` `board.tsx` `layout.ts` `shared.ts` `board.css` |
| Shelf | `shelf.tsx` `board.tsx` `layout.ts` `shared.ts` `shelf.css` `board.css` |
| Stream | `stream.tsx` `board.tsx` `layout.ts` `shared.ts` `stream.css` `board.css` |
| Domes | `domes.tsx` `board.tsx` `layout.ts` `shared.ts` `board.css` |
| Wallet | `wallet.tsx` `board.tsx` `layout.ts` `shared.ts` `wallet.css` `board.css` |
| Arc | `arc.tsx` `board.tsx` `layout.ts` `shared.ts` `arc.css` `board.css` |
| Index | `index.tsx` `board.tsx` `layout.ts` `shared.ts` `index.css` `board.css` |

`demo*`, `check*` and `ready.json` are not needed in your project.

Index is in `index.tsx`. Write its import out in full, `./board/index`, so that nobody takes it for the whole folder.

## What it cannot do

- It needs 720 px. On a phone show one stage as a list instead.
- Up to seven stages. With more it still works, but words get too narrow. Names of stages have room for about 11 letters.
- With a finger, a pull moves a card in the seven drawn designs. To scroll the page, start beside a card. In Soft, Sheet and Two-tone a finger always scrolls, and a card moves with the buttons inside it.
- Many cards in one stage: Soft, Sheet and Two-tone scroll. The others show as many as fit and a button such as "32 more" that turns to the next ones.
- It adds no cards, changes none and does not search. It does not save either: that is `onChange`.
- One card at a time.

| Design | Good to know |
|---|---|
| Bend | The band turns, so every second line runs from right to left. The right arrow key still goes to the next stage. |
| Shelf | Two stages stand open. The names of the others stand on their side. A press on a name opens it. |
| Stream | From seven cards in a stage on, it stays as thick and says how many more there are. |
| Domes | The cards sort themselves by amount, so you choose the stage and not the place in it. The whole pile is exact. A small card is drawn taller than its amount, so that it can be read. |
| Wallet | With seven stages at 720 px a card has room for the first name and the amount. |
| Arc | First names only, the rest is in the large card in the middle. At 720 px for up to five stages. If an amount is too long for the ring, only the large card shows amounts. |
| Index | You see the cards of one stage at a time. A press on a name opens it. |
