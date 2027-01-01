# File upload

Free, and in this project: Soft, Sheet and Two-tone. Paid, from https://dashmason.com: Patch, Iris, Stage, Wall, Shelf, Waves, Fold, Ribbon, Fuse and Pile.

Thirteen designs to collect photos or other files. Patch and Iris are made of the photos themselves, so they are the ones for pictures that people should look at while they send them. All of them take the same props, so you change the design by changing one import.

## Use it

Copy `theme.css` and this folder into your project, and load `theme.css` once.

```tsx
import { UploadSoft } from './upload/soft';

<form action="/products" method="post" encType="multipart/form-data">
  <UploadSoft title="Photos" note="Stoneware mug, oat" name="photos" required />
  <button>Save product</button>
</form>;
```

The files go with the form, as from any file field. To send each one at once, give `send`. The form then sends the answers of your server:

```tsx
<UploadSoft
  title="Photos"
  name="photos"
  defaultValue={[{ id: '71', name: 'front.jpg', size: 2_400_000, src: '/photos/71.jpg' }]}
  send={async (file, { signal }) => (await fetch('/photos', { method: 'POST', body: file, signal })).text()}
/>;
```

Your own colour: set `--ui-brand` on `<html>`, or on any element that also has `data-theme`. Dark: `data-theme="dark"`.

## The designs

Every design needs its own `.tsx` and `.css`, and these five: `shared.tsx`, `shared.css`, `data.ts`, `shapes.ts`, `width.ts`. The last column says what else. A name without an ending means both files, the `.tsx` and the `.css`.

| Design | What it is | Files | Also needs |
| --- | --- | --- | --- |
| `UploadPatch` | The photos are the card, edge to edge. Press one and the borders give way to it. | `patch`, `patch-shapes.ts` | `pieces`, `outlines.ts`, `glide.ts` |
| `UploadIris` | The opening of a lens. The photos are its blades, and you look through at one of them. | `iris`, `iris-shapes.ts` | `pieces`, `outlines.ts`, `glide.ts` |
| `UploadStage` | Every photo has its row. The one you pick opens into one shape with it, large, with its share and a bar. | `stage` | `art` |
| `UploadWall` | What is in is wall. What is not is a loose brick, and a bar in it fills as the photo comes in. | `wall` | `art` |
| `UploadShelf` | What is in is one piece with the shelf. What is too big sticks out over the others. The one that needs you is open. | `shelf` | `art` |
| `UploadWaves` | Each photo is a layer. The calm water below is where you drop. | `waves` | `art`, `small.css` |
| `UploadFold` | A map folded in six. Every photo lies on its own panel. | `fold` | `art`, `small.css` |
| `UploadRibbon` | One ribbon. It fills from the start, and you drop on what is still pale. | `ribbon` | `art`, `small.css` |
| `UploadFuse` | What is in grows together. A photo that failed stays loose. | `fuse` | `art`, `small.css` |
| `UploadPile` | Photos land on the pile. The air above them is where you drop. | `pile` | `art`, `small.css` |
| `UploadSoft` | Every photo is a soft tile. The round sign says: in, on its way, or too big. | `soft` | `everyday` |
| `UploadSheet` | Everything on one sheet. The photo on its way comes forward. | `sheet` | `everyday` |
| `UploadTwoTone` | The name in a block of colour, joined to its size in one line. | `two-tone` | `everyday` |

Patch and Iris fit into 300 px and take 1 to 12 photos. With more than six they get higher. The next eight always have six places and never change their height, and fit into 300 px as well. The last three grow with their photos, take as many as you say, and need 340 px. The files that begin with `demo` or `check` are not needed in your project.

`photos.ts` holds our example pictures for Patch and Iris: one mug in six views, such as `photos.front`, each with its `src` and `focus`. Nothing else needs it, so delete it once your own photos are in.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | required | What is collected. |
| `note` | `string` | none | Words at the top right. |
| `value`, `defaultValue` | `Photo[]` | empty | The photos. `defaultValue` only fills the card at the start. |
| `onChange` | `(value: Photo[]) => void` | none | Hears all photos after every change, also while one is on its way. |
| `send` | `(file, { onProgress, signal }) => Promise<string>` | none | Sends one file at once and answers with what the form sends for it, such as its address. Call `onProgress` with the bytes that have arrived. `signal` stops when somebody removes the photo. |
| `name` | `string` | none | The name in the form data. |
| `required` | `boolean` | `false` | The form is not sent without a photo. |
| `disabled` | `boolean` | `false` | Nothing can be added or removed, and the form sends nothing. |
| `hint` | `string` | none | What has to happen first, such as "Save the product first". Shown while `disabled`. |
| `error` | `string` | none | A mistake that you found. It goes when somebody changes the photos. |
| `accept` | `string[]` | `['JPG', 'PNG', 'WebP', 'TIF']` | The kinds of files, as people write them. |
| `maxSize` | `number` | `10_000_000` | The largest file, in bytes. |
| `max` | `number` | `6` | How many fit. Patch and Iris take 1 to 12, Soft, Sheet and Two-tone any number. The other eight always have six places. |
| `selected`, `defaultSelected` | `string \| null` | `null` | Only for Patch, Iris, Stage and Shelf: the `id` of the photo that stands large. `null` lets the design choose: in Stage and Shelf what needs you or is on its way, in Patch and Iris the first one that is in. |
| `onSelect` | `(id: string \| null) => void` | none | Hears which photo was pressed. |
| `locale` | `string` | `en-US` | How sizes and numbers are written. |
| `labels` | `Partial<UploadLabels>` | English | The words that the card writes itself. |

A photo:

| Field | Type | What it is |
| --- | --- | --- |
| `id`, `name` | `string` | Required. The name is the name of the file. |
| `size` | `number` | In bytes. |
| `src` | `string` | The address of the photo itself. Patch and Iris are made of it. Waves, Soft, Sheet and Two-tone show it small. |
| `focus` | `[number, number]` | Only for Patch and Iris, which cut the photos: the point that has to stay in sight, as parts of the width and the height. Default: `[0.5, 0.5]`. |
| `state` | `'in' \| 'sending' \| 'failed'` | Default: `in`. |
| `sent` | `number` | While it is sent: how many bytes have arrived. |
| `value` | `string` | What the form sends for it. Default: its `id`. |
| `file` | `File` | The file, if it was chosen here. |

## Words

`labels` replaces any of these. Words in curly brackets are filled in for you. A text with a `{count}` can have one form for each plural of your language, such as `{ one: '…', few: '…', other: '…' }`.

```ts
{ choose: 'Choose files', replace: 'Replace', retry: 'Retry',
  drop: { one: 'Drop a photo here', other: 'Drop photos here' }, dropMore: 'Drop here', upTo: { one: '{size} at most', other: 'Up to {max}, {size} each' },
  more: { one: '{count} more, {size} at most', other: '{count} more, {size} each' }, moreShort: '{count} more',
  letGo: { one: 'Let go to add {count} photo', other: 'Let go to add {count} photos' }, letGoShort: 'Let go to add', room: 'Room for {count}',
  off: 'No photos can be added now', then: 'Then you can add photos',
  taken: { one: 'There is room for one photo only', other: 'All {max} places are taken' }, removeFirst: { one: 'Remove it first', other: 'Remove one first' },
  none: 'No photos yet', in: '{count} of {max} in', sending: { one: '{count} on its way', other: '{count} on their way' },
  tooBig: '{count} too big', notSent: '{count} not sent', allIn: { one: 'Your photo is in. Remove it to add another', other: 'All {max} in. Remove one to add another' },
  partOf: '{part} of {size}', soFar: '{size} so far', waiting: 'On its way', isTooBig: '{size}, too big',
  isOver: '{size}, limit is {max}', isAbove: 'Over {max}', isNotSent: 'Not sent' }
```

The sentences about what just happened, and the words that only a screen reader hears, stand with these in `data.ts`. If you collect something else than photos, replace those with the word "photo" in them.

## Good to know

- The whole card takes a drop, also over its title. A file let go beside the card is not opened by the browser.
- "Choose files" is the browser's own file field. The files that are in lie in it, so `FormData`, `required` and the reset of a form work as always.
- While a photo is on its way, too big or not sent, the browser does not send the form and says why. Replace or Remove clears the way.
- A file that is too big stays in its place until it is replaced, so nobody wonders where it went. A wrong kind of file, or one too many, is named in the line below and not taken.
- A size above the limit is rounded up: 10.01 MB never reads as 10 MB.
- `fetch` cannot tell how much has arrived. Then leave `onProgress` out: the photo says "On its way" and shows no share. `XMLHttpRequest` can tell. For a photo that you steer yourself, `sent` without `size` says "3.1 MB so far".
- In Patch and Iris a press makes a photo large, and a second one lays it over all others. Escape puts it back. The large one has Replace and Remove. Delete takes out the photo that the keys are on.
- In Patch and Iris the colour of a photo rises as it comes in: at 62% it covers 62% of the area that you see. What the browser cannot show, such as a TIF, is a plain piece with its name.
- In Patch a photo that is too big sticks out of the card, up to 19 px at the right. It measures the room there first, so no page cuts it or scrolls sideways.
- Every design is whole without a picture. Waves, Soft, Sheet and Two-tone put the photo itself before its name, as a small square, when it has a `src` or was chosen here. What the browser cannot show, such as a TIF, has only its name.
- The other eight show no pictures. Their shapes say how far a photo is, and a picture would need a second layout.
- After Remove the keys go on with the next photo. In Patch and Iris that is the one that gets large.
- 1 MB is 1,000,000 bytes.

## What it cannot do

- The check of kinds and sizes is a help for people, not a lock. Check both on your server.
- It does not turn, cut or shrink the files, and does not change their order. Patch and Iris only show a part of each photo.
- It does not send a large file in pieces, and does not go on where a line broke off. "Retry" begins again.
- Only files. A picture dragged out of another web page is not taken.
- More than six photos only in Patch, Iris, Soft, Sheet and Two-tone. In a narrow Iris some blades are too thin for words. There a photo without a picture shows no name, and with ten or more one that failed only shows "Replace". The rest is said when it is large.
- It needs a browser with `light-dark()`, relative colours and container queries: Chrome 123, Safari 17.5, Firefox 128 or newer.
