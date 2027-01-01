# Progress

Free, and in this project: Soft, Sheet and Two-tone. Paid, from https://dashmason.com: Tally, Drops, Road, Arches, Tank and Ring.

Orders packed, rooms cleaned, accounts moved. Nine designs with the same props, so you swap one for another by changing the import.

## Use it

```tsx
import '../theme.css';
import { ProgressSoft } from './soft'; // or ProgressTank from './tank', and so on

<ProgressSoft
  title="Today" hint="19 Dec, 14:00"
  items={[
    { label: 'Orders handled', value: 119, total: 142, active: 4, expected: 'Done about 15:55', due: 'pickup at 17:00' },
    { label: 'Labels', value: 64, total: 142, error: 'Printer is offline' },
  ]}
  onRetry={(item) => startAgain(item.label)}
/>
```

The card is as wide as the box you put it in, from 340 px up. Set `--ui-brand` on the same element as `data-theme`, or on `:root`, and every colour follows.

## The designs and their files

Every design needs `shared.tsx`, `shared.css` and `data.ts`, and these:

| Design | Import | Files | Shows |
| --- | --- | --- | --- |
| Soft | `ProgressSoft` | `soft.tsx`, `soft.css`, `everyday.tsx`, `everyday.css` | all jobs, the first one large |
| Sheet | `ProgressSheet` | `sheet.tsx`, `sheet.css`, `everyday.tsx`, `everyday.css` | all jobs, the first one large |
| Two-tone | `ProgressTwoTone` | `two-tone.tsx`, `two-tone.css`, `everyday.tsx`, `everyday.css` | all jobs, the first one large |
| Tally | `ProgressVan` | `van.tsx`, `van.css`, `one-job.tsx`, `one-job.css`, `drawing.ts` | the first job, one piece for every order |
| Road | `ProgressRoad` | `road.tsx`, `one-job.tsx`, `one-job.css`, `drawing.ts` | the first job, as a way to the pickup |
| Drops | `ProgressDrops` | `drops.tsx`, `drops.css`, `one-job.tsx`, `one-job.css`, `drawing.ts` | the first job |
| Tank | `ProgressTank` | `tank.tsx`, `tank.css`, `one-job.tsx`, `one-job.css`, `drawing.ts` | the first job |
| Ring | `ProgressRing` | `ring.tsx`, `one-job.tsx`, `one-job.css`, `drawing.ts` | the first job |
| Arches | `ProgressArches` | `arches.tsx`, `arches.css`, `one-job.tsx`, `one-job.css`, `drawing.ts` | the first three jobs |

## Props

| Prop | What it is | Without it |
| --- | --- | --- |
| `items` | The jobs, see below. The first one is the main one. | required |
| `title` | The heading over a list of jobs. Tally, Road, Drops, Tank, Ring and Arches take the name of the first job as the heading instead. | no heading |
| `hint` | A few words at the right of the heading, such as `"19 Dec, 14:00"`. | nothing |
| `onRetry` | `(item, index) => …`, called by the button of a stopped job. Return a promise and the button says "Trying…" until it is settled. | no button |
| `locale` | How numbers are written, such as `'de-DE'`. | `'en-US'` |
| `labels` | Your own words, any of: `of` (`'of {total}'`), `limit` (`'limit {limit}'`), `soFar`, `counting`, `left` (`'{count} left'`), `done`, `stopped`, `stoppedAt` (`'Stopped at {count}'`), `active` (`'{count} in progress now'`), `over` and `under` (`'{amount} over the limit of {limit}'`), `overBy` (`'{amount} over'`), `points` (`'{count} points'`), `retry`, `trying`, `moving`, `empty`. | English |

One job:

| Field | What it is |
| --- | --- |
| `label` | Its name. Each name stands only once in a card. Required. |
| `value` | How much is done. Required. |
| `total` | How much there is in all. Leave it out while nobody knows: the card says "48 so far" and shows that it is still counting. |
| `active` | How much is in hand right now, on top of `value`. |
| `limit` | For a measure that should stay low, such as a return rate: the most it may be. Then `total` is not needed. |
| `format` | `'percent'` takes 3.4 for 3.4%. |
| `text` | Stands in place of the numbers, such as `'14:00'` for the time that is gone. |
| `expected`, `due` | When it will be done, and when it has to be: `'Done about 15:55'`, `'pickup at 17:00'`. |
| `error` | Why it stopped. A job with an error is a stopped job. |

## The pieces in Tally

Up to a `total` of 200 every order has its own piece. What is done is one block, what is in hand has docked on to it, and what is left stands loose.

From 201 on a piece stands for more than one order: for 2, 5, 10, 20, 50, 100 and so on, the smallest of these that keeps the card at 200 pieces or fewer. With 12,400 of 13,000 done a piece stands for 100. A piece joins the block when all of its orders are done, and it docks when work on one of them is under way. The numbers in words are always exact. The card does not say how many orders a piece stands for.

A measure with a `limit` has no orders to count. There a piece is one hundredth of the limit.

## When a number changes

The card draws what you give it. When a number changes, pass the new `items`. Screen readers are told when a job stops, moves again or is done.

## What it cannot do

- Count by itself, ask a server, or work out when a job will be done.
- Money, sizes such as MB, or more than one digit after the point. Use `text` for those.
- A stop, pause or cancel button, or a click on a job.
- More than one job in Tally, Road, Drops, Tank and Ring, and more than three in Arches.
- Show in colour that a measure is over its limit in Tally, Road, Drops, Tank and Ring. They only say it. Use Soft, Sheet, Two-tone or Arches.
- Below 400 px inside the card, Tally, Road, Drops, Ring and Arches show `expected` and leave out `due`.
- Text from right to left inside the drawing.
- Old browsers. It needs `light-dark()`, container queries and relative colours. Tested on Linux in Chrome, in Firefox and in WebKit, the engine of Safari. Not tested in Safari itself.
