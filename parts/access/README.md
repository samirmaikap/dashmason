# Who may do what

Free, and in this project: Soft, Sheet and Two-tone. Paid, from https://dashmason.com: Rooms, Key, Stream, Petals, Stairs, Shelf and Cross.

Ten designs for the page where a business decides which person may do what. All ten take the same props, so you change the design by changing one import.

Seven are one large drawing of a person and an area:

- `AccessRooms`: the areas are rooms on one hall. A door is as wide, and the person comes in as far, as the right allows.
- `AccessKey`: the rights are the teeth of a key. Everybody has a small key below.
- `AccessStream`: streams run from the person to the areas, and from the people to the area. The thicker, the more one may do.
- `AccessPetals`: the areas stand round the person, and the picked one opens.
- `AccessStairs`: the areas of a person climb from the left, the people of an area from the right.
- `AccessShelf`: an area is a book, as tall as the number of people who get in.
- `AccessCross`: the column of the person and the row of the area are one shape. Where they meet stands the answer.

Three are a table with the areas on the left and the roles beside each other:

- `AccessSoft`: every role is a soft block, and the one you press rises.
- `AccessSheet`: one sheet for everybody, and what you press comes forward.
- `AccessTwoTone`: the role in a block of colour, joined to what it may do.

## Use it

Copy `theme.css` and this folder into your project, and load `theme.css` once.

```tsx
import { AccessRooms } from './access/rooms';

<AccessRooms
  areas={[
    { id: 'orders', name: 'Orders' },
    { id: 'payouts', name: 'Payouts', isRisky: true },
  ]}
  people={[
    { id: 'mira', name: 'Mira Okafor', role: 'owner' },
    { id: 'juno', name: 'Juno', role: 'packing' },
  ]}
  defaultValue={{
    roles: [
      { id: 'owner', name: 'Owner', isOwner: true, rights: { orders: 3, payouts: 3 } },
      { id: 'packing', name: 'Packing', rights: { orders: 2 } },
    ],
    extras: [{ person: 'juno', area: 'orders', name: 'Refund', limit: 'up to $50' }],
  }}
  onChange={(value) => saveRights(value)}
/>;
```

A right is one of four steps: 0 nothing, 1 see, 2 change, 3 everything.

A change waits until somebody presses Save. Only then `onChange` comes, with all roles and extra rights. More rights in an area with `isRisky`, and the step Everything anywhere, are a question first if somebody has that role.

The component shows and changes rights. Your server has to enforce them.

The card is as wide as the element around it. All ten are drawn for 720 px and more. In a narrower place the large drawings are pushed sideways; in the tables the roles slide and the areas stay.

Your own colour: set `--ui-brand` on `<html>`, or on any element that also has `data-theme`. Dark: `data-theme="dark"`.

What each design needs beside `theme.css`:

| Design | Files |
| --- | --- |
| Rooms, Key, Stream, Petals, Stairs, Shelf, Cross | its own `.tsx` and `.css`, `board.tsx`, `board.css`, `shapes.ts`, `shared.tsx`, `shared.css` |
| Soft, Sheet, Two-tone | its own `.tsx` and `.css`, `table.tsx`, `table.css`, `shared.tsx`, `shared.css` |

`icons.tsx` holds the icons of the demo. The files that begin with `demo` or `check` are not needed in your project.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `areas` | `AccessArea[]` | required | What can be opened or closed, see below. |
| `people` | `AccessPerson[]` | required | Everybody, each with one role, see below. |
| `value`, `defaultValue` | `{ roles, extras? }` | no roles | The rights that are active. Pass `value` to keep them yourself, `defaultValue` to let the component keep them. |
| `onChange` | `(value) => void` | none | After Save, and after Take back. |
| `selected`, `defaultSelected` | `{ person?, role?, area? }` | the first person | What is in front. The large drawings show a person or a role with an area, the tables one of the three. |
| `onSelect` | `(selected) => void` | none | After somebody picks something else. |
| `open`, `defaultOpen` | `boolean` | `true` | Closed, a large drawing is one row, and a table folds its areas away. |
| `onOpenChange` | `(open) => void` | none | After it opens or closes. |
| `title` | `string` | `Who may do what` | The heading. |
| `locale` | `string` | `en-US` | How numbers are written. |
| `labels` | `Partial<AccessLabels>` | English | The words that the component writes itself, see below. |

An area:

| Prop | Type | What it does |
| --- | --- | --- |
| `id`, `name` | `string` | Required. A name that is too long ends in dots and is shown whole under the mouse. |
| `group` | `string` | Areas with the same group stand together. The large drawings show one group at a time, at most ten areas. |
| `icon` | `ReactNode` | Any icon that takes its colour from `currentColor`. Shown by the tables. |
| `isRisky` | `boolean` | Whoever gives more rights here is asked first. |

A person has `id`, `name`, `role` (the id of a role) and, for the tables, `picture` (an address). Without a picture the initials stand there.

A role has `id`, `name`, `rights` (one step for each area, by its id; an area that is missing is closed) and `isOwner`. As long as one person alone has a role with `isOwner`, nobody can change it.

An extra right belongs to one person: `person`, `area`, `name`, `limit` and `isOff`.

## Words

Every word can be changed through `labels`: `steps` are the four steps, `does` the same steps inside a sentence, `means` what each step is. Words with one and many take both, for example `person: ['{count} person', '{count} people']`. The whole list is `LABELS` in `shared.tsx`. What stands in braces is filled in.

## Keys

Tab goes from group to group. In the large drawings the arrows up and down change the right in the picked area, and left, right, Home and End go to another area. Escape leaves a question, Ctrl or Cmd and Z takes back one step.

In the tables the arrows, Home and End walk through people, roles and rights. Enter opens the four steps, the arrows pick one, and Escape closes them.

## What it cannot do

- Give a person another role, delete a role, or rename one that is saved. Do that where you keep your people, and pass the new `people` and `value`.
- Undo takes back one step in the large drawings, and everything that waits in the tables.
- The tables have no Take back, and an extra right can be seen there but not turned off.
- A person has one extra right at most in each area in the large drawings. The tables show all of them.
- The large drawings are drawn to their measured size. The server assumes a wide place, and the browser draws them again as soon as it has measured.
- The corners inside the large drawings do not follow `--ui-radius`.
