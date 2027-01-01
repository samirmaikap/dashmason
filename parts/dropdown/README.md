# Dropdown

Free, and in this project: Soft, Sheet, Two-tone and Nest. Paid, from https://dashmason.com: Folders, Waves, Fold, Stack, Beside, Tiles, River and Headline.

Twelve designs for a field in which you choose one thing from a list. All twelve take the same props, so you change the design by changing one import.

- `DropdownFolders`: a drawer with a tab for every choice. Yours is the deep one.
- `DropdownWaves`: no boxes. Every choice is a layer with an edge like a wave.
- `DropdownNest`: a box in a box. Your choice is part of the box itself.
- `DropdownFold`: a paper leaflet. Closed it is folded flat, open it folds out.
- `DropdownStack`: a pile of sheets with your choice on top. The others slide out from behind it.
- `DropdownBeside`: the list opens next to the field, and your choice stays joined to it.
- `DropdownTiles`: one block cut into pieces. Every choice is one short move away.
- `DropdownRiver`: one band runs through every choice.
- `DropdownHeadline`: the choice is one large word. There is no box until you open it.
- `DropdownSoft`: the list opens inside the outline of the field. Every choice has a round icon.
- `DropdownSheet`: the field comes forward in light colour, and the list hangs under it.
- `DropdownTwoTone`: name and choice are two joined blocks, and so are icon and word.

## Use it

Copy `theme.css` and this folder into your project, and load `theme.css` once.

```tsx
import { DropdownFolders } from './dropdown/folders';

<DropdownFolders
  label="Fulfilment"
  placeholder="Choose a status"
  items={['Unfulfilled', 'Packed', 'Shipped', 'Delivered']}
  defaultValue="Packed"
  onChange={(status) => save(status)}
/>;
```

With icons, and with a value that is not the word itself: `items={[{ value: 'packed', label: 'Packed', icon: <BoxIcon /> }]}`.

Your own colour: set `--ui-brand` on `<html>`, or on any element that also has `data-theme`. Dark: `data-theme="dark"`.

What each design needs beside `theme.css`:

| Design | Files |
| --- | --- |
| Folders | `folders.tsx`, `folders.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Waves | `waves.tsx`, `waves.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Nest | `nest.tsx`, `nest.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Fold | `fold.tsx`, `fold.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Stack | `stack.tsx`, `stack.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Beside | `beside.tsx`, `beside.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Tiles | `tiles.tsx`, `tiles.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| River | `river.tsx`, `river.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Headline | `headline.tsx`, `headline.css`, `piece.tsx`, `piece.css`, `shapes.ts`, `shared.tsx` |
| Soft | `soft.tsx`, `soft.css`, `card.tsx`, `card.css`, `shared.tsx` |
| Sheet | `sheet.tsx`, `sheet.css`, `card.tsx`, `card.css`, `shared.tsx` |
| Two-tone | `two-tone.tsx`, `two-tone.css`, `card.tsx`, `card.css`, `shared.tsx` |

`icons.tsx` holds the icons of the demo. The files that begin with `demo` or `check` are not needed in your project.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | needed | The name of the field. |
| `items` | `(string \| { value, label, icon? })[]` | needed | What you can choose from. A word alone is its own value. No two may have the same value. |
| `value`, `defaultValue`, `onChange` | `string`, `(value) => void` | `''` | The value of the chosen item. `''` is nothing chosen yet. |
| `open`, `defaultOpen`, `onOpenChange` | `boolean`, `(open) => void` | `false` | Whether the list is open. |
| `placeholder` | `string` | `'Choose one'` | What stands in the field while nothing is chosen. |
| `icon` | `ReactNode` | none | Soft only: the icon of the field while the chosen item has none. |
| `search` | `string` | none | Soft, Sheet and Two-tone: puts a search line on top of the list, with these words in it, such as `"Search customers"`. |
| `hint` | `string` | none | A line under the field. |
| `error` | `string` | none | What is wrong. The field turns coral, and this takes the place of `hint`. |
| `name` | `string` | none | The name of the field in a form. The form gets the value of the item. |
| `required` | `boolean` | `false` | A form does not go off while nothing is chosen. The field then says so by itself. |
| `disabled` | `boolean` | `false` | The field cannot be used, and a form does not get it. |
| `labels` | `Partial<DropdownLabels>` | English | The words the dropdown writes itself: `empty` ("{label} is still empty.") and `nothing` ("Nothing found"). |

`value` and `open` can be left to the dropdown, or held by you. Hand in `value` and it only changes when you change it.

## Keys

Enter, Space and the arrows open the list. Arrows, Home and End go through it, and letters go to the word that begins with them. Enter chooses, Escape closes and keeps your choice, Tab closes and goes on.

## Good to know

- An icon takes its colour from `currentColor`. Without one, Soft, Sheet and Two-tone write the initials. The other nine show words only.
- The open list lies over the page and does not move it. Leave room below it, or it lies over what comes next. A parent with `overflow: hidden` cuts it.
- Made for a field of 292 to 640 px. A name that is too long gets smaller, then goes on two lines, then ends in dots with the whole name in its `title`.
- In a list of more than eight, Tiles puts three in a row. A list that is higher than the window scrolls.

## What it cannot do

- Choose more than one item, or put items into groups.
- Switch off a single item.
- Open upwards. Near the bottom of a page it scrolls itself into view.
- Load items while you type. `search` looks through the items you hand in.
