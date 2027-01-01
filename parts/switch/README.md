# Switch

Free, and in this project: Soft, Sheet and Two-tone. Paid, from https://dashmason.com: Glide, Tiles, Sides, Comb, Neck, Rocker and Pocket.

Ten designs of the same thing: a list of settings, each on or off, changed at once without a Save button. All ten take the same props, so you swap the design by changing one import. React 18 or 19, nothing else.

## Use it

1. Copy the files of one design from the table below, and `theme.css`, into your project.
2. Load `theme.css` once, set your colour and font there.
3. Write:

```tsx
import { SwitchGlide } from './switch/glide';

<SwitchGlide
  title="Messages to Mira"
  defaultValue={['order', 'payment']}
  onChange={(value) => saveSettings(value)}
  items={[
    { value: 'order', label: 'New order', icon: <BagIcon /> },
    { value: 'payment', label: 'Payment failed', icon: <CardIcon /> },
    { value: 'week', label: 'Weekly summary', disabled: true, hint: 'Not in your plan' },
  ]}
/>
```

If `saveSettings` returns a promise, the switch says "Saving…" when it takes longer than a moment. If the promise fails, the switch goes back and says so. The next press tries again. Pressed again while it is being saved, the last press counts.

These are the browser's own checkboxes with the role of a switch. In a form with `name="messages"` you get what is on with `new FormData(form).getAll('messages')`.

## Props

| Prop | What it is |
|---|---|
| `title` | The heading. It also names the group for a screen reader. |
| `items` | The switches. See below. |
| `name` | The name in the form. |
| `value`, `defaultValue` | A list of the values that are on. `value` steers from outside, `defaultValue` is only the start. |
| `onChange` | Gets the new list, and the value of the one that changed. Return a promise to show that it is being saved. If you steer with `value` and the promise fails, put `value` back yourself. |
| `labels` | Your words for `on`, `off`, `working`, `failed`, `stillOn`, `stillOff` and `again`. |

| Item | What it is |
|---|---|
| `value`, `label` | What the form gets, and the name that people read. |
| `icon` | Any icon that takes its colour from `currentColor`. Tiles, Neck and Rocker look empty without one. Two-tone never shows it. |
| `disabled` | It stays as it is. Tab still reaches it, so that the reason is heard. If it is on, the form still gets it. |
| `hint` | Why it is switched off. |
| `required` | The form cannot be sent before it is on. |
| `status` | `working` or `failed`, if you want to steer that yourself. |

## Files

| Design | Files |
|---|---|
| Soft | `soft.tsx` `soft.css` `everyday.tsx` `everyday.css` `shared.ts` |
| Sheet | `sheet.tsx` `sheet.css` `everyday.tsx` `everyday.css` `shared.ts` |
| Two-tone | `two-tone.tsx` `two-tone.css` `everyday.tsx` `everyday.css` `shared.ts` |
| Glide | `glide.tsx` `glide.css` `line.css` `list.tsx` `list.css` `shared.ts` |
| Tiles | `tiles.tsx` `tiles.css` `list.tsx` `list.css` `shared.ts` |
| Sides | `sides.tsx` `sides.css` `list.tsx` `list.css` `shared.ts` |
| Comb | `comb.tsx` `comb.css` `line.css` `list.tsx` `list.css` `shared.ts` |
| Neck | `neck.tsx` `neck.css` `list.tsx` `list.css` `shared.ts` |
| Rocker | `rocker.tsx` `rocker.css` `list.tsx` `list.css` `shared.ts` |
| Pocket | `pocket.tsx` `pocket.css` `line.css` `list.tsx` `list.css` `shared.ts` |

`demo*`, `check*` and `ready.json` are not needed in your project.

## What it cannot do

- It is a card with a title. The seven drawn designs go down to 300 px, Soft, Sheet and Two-tone to 340 px. It is too tall for a table row.
- Sides: a name has only half of the card, so keep names short. Comb: made for two switches or more.
- In a card under about 430 px "Not saved, still off" becomes "Not saved". The switch itself still shows it.
- In a card under about 340 px Comb and Pocket leave out the icon beside the name.
- A very long word breaks where the line ends. Put a soft hyphen (`\u00AD`) in it to choose the place.
- It does not ask "Are you sure?" and has no Undo.
