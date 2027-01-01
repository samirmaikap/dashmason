# Avatar

Free, and in this project: Soft, Sheet and Two-tone. Paid, from https://dashmason.com: Peek, Arches, Hand, Crowd, Arc, Cells, Bend and Hills.

Eleven designs that show who works on something: a team, one of them in front, and who is here, away or only invited. All eleven take the same props, so you change the design by changing one import.

- `AvatarPeek`: everybody has a tube. Whoever is here has popped out of it, whoever is away is down inside. Good for a team where it matters who can be asked right now.
- `AvatarArches`: a tall window for everybody. Yours is wide, and whoever is away sits lower.
- `AvatarHand`: a hand of cards, one for everybody. Yours is in front.
- `AvatarCrowd`: one picture of everybody. Whoever is here stands in front.
- `AvatarArc`: everybody sits round the one you are on.
- `AvatarCells`: one picture, cut up. The one you are on has the biggest piece.
- `AvatarBend`: one long band. It turns round the one you are on.
- `AvatarHills`: close by is here now, behind the hill is away.
- `AvatarSoft`: round faces that overlap. The one you press stands large above them.
- `AvatarSheet`: everybody on one sheet. The one you press comes forward.
- `AvatarTwoTone`: faces side by side like tiles. The one you press is joined to the name.

## Use it

Copy `theme.css` and this folder into your project, and load `theme.css` once.

```tsx
import { AvatarArches } from './avatar/arches';

<AvatarArches
  title="Order #4824"
  items={[
    { value: 'mira', label: 'Mira Okafor', role: 'Owner', state: 'here', photo: '/people/mira.jpg' },
    { value: 'dev', label: 'Dev Patel', role: 'Packing', state: 'away' },
  ]}
  onSelect={(value) => show(value)}
/>;
```

Without a photo you see the initials. For a drawn person: `import { faces } from './avatar/faces'` and `face: faces.mira`.

In a table cell or beside a name: `<AvatarArches size="small" title="Order #4824" items={people} />`.

Your own colour: set `--ui-brand` on `<html>`, or on any element that also has `data-theme`. Dark: `data-theme="dark"`.

What each design needs beside `theme.css`:

| Design | Files |
| --- | --- |
| Peek | `peek.tsx`, `peek.css`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Arches | `arches.tsx`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Hand | `hand.tsx`, `hand.css`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Crowd | `crowd.tsx`, `crowd.css`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Arc | `arc.tsx`, `arc.css`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Cells | `cells.tsx`, `cells.css`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Bend | `bend.tsx`, `bend.css`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Hills | `hills.tsx`, `hills.css`, `picture.tsx`, `picture.css`, `pieces.tsx`, `small.tsx`, `small.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Soft | `soft.tsx`, `soft.css`, `round.css`, `card.tsx`, `card.css`, `shared.tsx`, `shared.css` |
| Sheet | `sheet.tsx`, `sheet.css`, `round.css`, `card.tsx`, `card.css`, `shared.tsx`, `shared.css` |
| Two-tone | `two-tone.tsx`, `two-tone.css`, `card.tsx`, `card.css`, `shared.tsx`, `shared.css` |

`faces.tsx` holds twelve drawn people, and `face(…)` to make more. You only need it if you use them. The files that begin with `demo` or `check` are not needed in your project.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | needed | What these people work on. |
| `items` | `AvatarItem[]` | needed | The people, see below. No two may have the same value. |
| `selected`, `defaultSelected`, `onSelect` | `string`, `(value) => void` | the first person | Who stands in front. |
| `open`, `defaultOpen`, `onOpenChange` | `boolean`, `(open) => void` | `false` | Whether the people behind the "+6" are shown. With `size="small"`: whether the list of everybody is open. |
| `size` | `'large' \| 'small'` | `'large'` | `small` is a picture of 44 px with the names beside it. In Soft, Sheet and Two-tone it is a whole row. |
| `children` | `ReactNode` | none | With `size="small"`: what stands at the end of the row, such as a number and an amount. |
| `labels` | `Partial<AvatarLabels>` | English | The words the avatars write themselves, such as "here now" and "{count} people". |

One person in `items`:

| Key | What it is |
| --- | --- |
| `value`, `label` | A key of your own, and the whole name. |
| `role` | What this person does. |
| `state` | `'here'`, `'away'` or `'invited'`. Leave it out for everybody if you do not know it, and nothing is said about it. |
| `photo` | An address of a picture. A person who is only invited shows no photo. |
| `face` | A drawn person from `faces.tsx`. A `photo` comes first. |
| `you` | `true` for the person who looks at the page. Peek writes "You" on their tube, the other designs leave it out. |
| `color` | The ground behind this person in the first eight: `1` to `5` for `--ui-c1` to `--ui-c5`, `6` for a pale coral. Without it they take turns. |

`selected` and `open` can be left to the avatars, or held by you. Hand in `selected` and it only changes when you change it.

## Keys

Tab stops once, at the one you are on. Arrows, Home and End go from one to the next in the order of your list. Then comes the "+6": Enter opens it. In the first eight it is a list, in which arrows go up and down and Escape closes it.

## Good to know

- Whoever is away is tinted in two colours of your theme, a photo too. Beside photos and initials a moon says away and an envelope says invited.
- The initials stay until a photo is there, and when it does not load. Two people with the same initials: the second one gets "May" instead of "MO".
- On a wide card fit seven people, on a phone 4 in Peek and Arches, 5 in Hand, Crowd, Cells and Bend, 6 in Arc and Hills. The others are behind the "+6". Crowd and Hills have at most three places for people who are here, and Hills three for people who are away. Soft, Sheet and Two-tone show five.
- The first eight are made for a card of 300 px and more, and change to their wide drawing at 616 px. Soft, Sheet and Two-tone are made for 340 to 640 px.
- In Peek the tubes glide when somebody else is chosen, or when a `state` changes. Whoever asked their system for less motion sees the end at once.
- Small, the first eight need a cell of 168 px. Give Arc 184 px from a hundred people on.
- Several small rows of Sheet, one directly after the other, join to one sheet.

## What it cannot do

- Show more than one person in front, or add and remove people.
- Show names in Crowd for whoever stands behind, and in Arc for whoever sits round. A press shows them.
- Be larger than small and smaller than large: there are two sizes.
- Know who is here. You hand in `state`, and hand it in again when it changes.
