# Tired of looking at boring dashboards?

You ask your AI for a dashboard. You get four white cards, one purple line and a table. You ask for something else, and the purple line gets a gradient. AI slop.

**Maybe you should try Dashmason.** It is a free dashboard design skill for Claude Code, Codex and Cursor. It gives your AI 244 finished React designs to build with: menus, charts, tables, forms. Say what your business does, and the page lands in your project as code that is yours.

```bash
npx skills add samirmaikap/dashmason
```

Then ask your AI: *"Build a dashboard for my hotel with 40 rooms."*

<p><a href="https://samirmaikap.github.io/dashmason/vans/"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="pictures/one-vans.webp">
  <img src="pictures/top.webp" alt="One message is typed and a finished dashboard appears, four times: 12 delivery vans on their rounds, a hotel with its 40 rooms, a bike repair shop, and the usage of an AI writing app in the dark">
</picture></a></p>

**[Click through all four and change their colours](https://samirmaikap.github.io/dashmason/vans/)**

**244 dashboard designs, 72 parts. Free, MIT.** React 18 or 19, next to Tailwind or without it. Tried with Claude Code and Codex. It installs for Cursor too, but we have not tried it there yet.

## What are you tired of?

| Tired of | With Dashmason |
| --- | --- |
| **Four white cards on every page** | 25 designs for figures alone: against a goal, right now, this week and last week, what a sum is made of |
| **A line chart for everything** | 27 kinds of chart in 83 designs. Your AI picks the one that answers the question |
| **AI slop purple** | 14 colour pairs or your own colour, from a quiet white page to a bold one |
| **One look, take it or leave it** | Swap any part for another design. The rest of the page stays |
| **Pretty until real data comes in** | Long names, empty screens, loading and the keyboard are part of the design, not a job for later |
| **Fighting a component library** | The code lands in your project and belongs to you. Nothing to depend on but React |

## Make it yours

<p><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="pictures/colours.webp">
  <img src="pictures/choices.webp" alt="One hotel dashboard, changed by one sentence after the other: another chart, other figures, a stronger menu, other colours, less colour, dark">
</picture></p>

Say what you want changed. Everything else stays as it is.

- **Every part on its own.** 3 or 4 designs for each: this chart, that table, another menu.
- **The colours.** 14 ready pairs, or your own brand colour. All other shades follow from it.
- **How deep the colour is.** White, quiet, soft or full, with the same colours.
- **Light or dark.** Every design, in every colour.
- **The pages.** As many as you need. A new one takes the look you already have.

![One hotel dashboard in four depths of colour, from white to full, and in seven colour pairs and one own colour](pictures/colours.webp)

## Try it in a minute

Install it, then say these to your AI, one after another:

```text
Build a dashboard for a hotel with 40 rooms.
```

```text
Show me the other charts and take the boldest one.
```

```text
Use the colours Blaze, but quieter, and make it dark.
```

```text
Add a page for housekeeping.
```

Each time only what you name changes.

**Did it save you from four more white cards?** Leave a star, so the next tired person finds it.

## One message, one dashboard

<table>
<tr>
<td width="50%" valign="top"><a href="https://samirmaikap.github.io/dashmason/vans/"><img src="pictures/one-vans.webp" alt="Twelve vans on their rounds, three of them late, and a list of what needs somebody now"></a><br>"Build a dashboard for my delivery company, we have 12 vans. Orange, please."</td>
<td width="50%" valign="top"><a href="https://samirmaikap.github.io/dashmason/hotel/"><img src="pictures/one-hotel.webp" alt="All 40 rooms on four floors, who is in them, and what is to do before the next guests arrive"></a><br>"Build a dashboard for my hotel with 40 rooms."</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://samirmaikap.github.io/dashmason/repair/"><img src="pictures/one-repair.webp" alt="A board of 14 bikes, and a drawing of a bike with the parts that run short"></a><br>"Build a dashboard for my bike repair shop. Calm colours."</td>
<td width="50%" valign="top"><a href="https://samirmaikap.github.io/dashmason/ai/"><img src="pictures/one-ai.webp" alt="Words written in 12 weeks, customers who run out of words, and how much of each text people keep"></a><br>"Build a usage dashboard for our AI writing app. Dark."</td>
</tr>
</table>

Four messages, four different pages. The skill tells your AI to find out what the work is before it picks a design. A hotel has rooms, a repair shop has jobs that move from stage to stage, a delivery company has vans that run late. What no design can show, like the plan of the rooms or the bike, it draws itself in the same look.

<sub>Claude Code built each page from the message under it, with this skill, in 7 to 11 minutes. We asked it to look at its page and fix what is wrong. Afterwards we fixed one fault in a design of ours, a number that was hard to read. The names and numbers are its own examples.</sub>

## What is inside

![Eleven designs from Dashmason: figures, charts and a list, in different colours](pictures/parts.webp)

All designs of a part take the same props, typed. Another design is another import and nothing more. If you don't want to pick part by part, take one of three sets that match from the menu to the last button: Soft, Sheet or Two-tone.

<details>
<summary><b>See all 72 parts</b></summary>

| | Designs | Parts |
| --- | --- | --- |
| **Figures** | 25 | [stat card](parts/stat/README.md), [one figure](parts/stat-one/README.md), [this week and last week](parts/stat-versus/README.md), [against a goal](parts/stat-goal/README.md), [right now](parts/stat-live/README.md), [what it is made of](parts/stat-made-of/README.md), [is all well](parts/stat-well/README.md), [many figures](parts/stat-many/README.md) |
| **Bar charts** | 28 | [bar chart](parts/bar-chart/README.md), [days and a goal](parts/bar-goal/README.md), [two weeks](parts/bar-versus/README.md), [many days](parts/bar-many/README.md), [won and lost](parts/bar-up-down/README.md), [best sellers](parts/bar-ranking/README.md), [how a total is built](parts/bar-build/README.md), [what is usual](parts/bar-spread/README.md), [days and their average](parts/bar-average/README.md) |
| **Lines and areas** | 25 | [line chart](parts/line-chart/README.md), [several lines](parts/line-several/README.md), [a whole year](parts/line-year/README.md), [what comes next](parts/line-next/README.md), [one area](parts/area-one/README.md), [areas on each other](parts/area-layers/README.md), [shares](parts/area-share/README.md), [a line to reach](parts/area-goal/README.md) |
| **More charts** | 30 | [pie chart](parts/pie/README.md), [in the good range](parts/gauge/README.md), [where people drop out](parts/funnel/README.md), [what hangs on what](parts/network/README.md), [busy hours](parts/busy-hours/README.md), [every day of the year](parts/year-days/README.md), [who passed whom](parts/rank-race/README.md), [time plan](parts/time-plan/README.md), [days without a fault](parts/uptime/README.md), [small charts for a table](parts/row-charts/README.md) |
| **Records** | 36 | [progress](parts/progress/README.md), [status label](parts/status/README.md), [avatar](parts/avatar/README.md), [table](parts/table/README.md), [list](parts/list/README.md), [tree](parts/tree/README.md), [calendar](parts/calendar/README.md), [map](parts/map/README.md), [bill lines](parts/bill/README.md), [file viewer](parts/viewer/README.md) |
| **Getting around** | 26 | [side menu](parts/side-menu/README.md), [header](parts/header/README.md), [breadcrumbs](parts/breadcrumbs/README.md), [tabs](parts/tabs/README.md), [steps](parts/steps/README.md), [page numbers](parts/page-numbers/README.md), [accordion](parts/accordion/README.md) |
| **Choosing and typing** | 40 | [search and filters](parts/search/README.md), [filter bar](parts/filter-bar/README.md), [form fields](parts/form-fields/README.md), [dropdown](parts/dropdown/README.md), [date and time](parts/date/README.md), [checkbox and radio](parts/choice/README.md), [switch](parts/switch/README.md), [slider](parts/slider/README.md), [tags](parts/tags/README.md), [file upload](parts/upload/README.md), [who may do what](parts/access/README.md) |
| **Actions** | 11 | [button](parts/button/README.md), [menu](parts/menu/README.md), [board](parts/board/README.md) |
| **Messages** | 23 | [popup](parts/popup/README.md), [tooltip](parts/tooltip/README.md), [alert](parts/alert/README.md), [empty screen](parts/empty/README.md), [loading](parts/loading/README.md), [comments and chat](parts/chat/README.md) |

</details>

## Other ways in

**As a Claude Code plugin:**

```text
/plugin install dashmason --marketplace samirmaikap/dashmason
```

**As an MCP server:**

```json
{ "mcpServers": { "dashmason": { "command": "npx", "args": ["-y","--allow-git=root","github:samirmaikap/dashmason","mcp"] } } }
```

**By hand, without an AI:**

```bash
npx -y --allow-git=root github:samirmaikap/dashmason list
npx -y --allow-git=root github:samirmaikap/dashmason guide stat
npx -y --allow-git=root github:samirmaikap/dashmason add stat/soft table/soft
```

```tsx
import './parts/font.css';
import './parts/theme.css';
import { StatSoft } from './parts/stat/soft';

<StatSoft items={[{ label: 'Bookings', value: 142, change: 8.4 }]} />;
```

`--allow-git=root` is there because this comes straight from GitHub and not from npm.

## Fair questions

**Why not just ask the AI?** You can, and a good model builds a decent page. But it draws every part from nothing, every time. Here the parts are drawn, they match, and you can swap one without starting again.

**Is it really free?** Yes, under the MIT licence. Use it at work, change it, sell what you build with it.

**What lands in my project?** A folder called `parts` with plain React and CSS. One table is 7 files and 55 KB, fonts included. A file that you changed stays as you left it, unless you say otherwise.

**Does it get along with Tailwind?** Yes. The parts bring their own CSS. We built the same pages with and without Tailwind 4, and they look the same.

**Can I use it in a project that is already there?** Yes. Take a single table or the whole page.

**Will my page look like the next one?** Not if you don't want it to. Every part has three or four designs, there are 14 colour pairs, and your own colour works too.

## Good to know

- It needs a browser from the second half of 2024 or later: Chrome 123, Safari 17.5, Firefox 128.
- With TypeScript it needs `"lib": ["ES2023", "DOM", "DOM.Iterable"]` or newer in `tsconfig.json`. New projects of Vite and Next.js have that.
- It is made for the web. Most parts work from 340 px wide. These need 720 px: who may do what, board, time plan, calendar, bill lines, file viewer and comments and chat. `list <part>` also names the designs that are not for a phone. All of them write from left to right only.

Missing a part or a chart? [Tell us](https://github.com/samirmaikap/dashmason/issues) what your business does.

## Licence

[MIT](LICENSE). The font and the packages of others are listed in [NOTICES.md](NOTICES.md).
