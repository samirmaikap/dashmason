# Dashmason: a dashboard skill for Claude Code and Codex

**214 dashboard designs, 62 parts. Free.** Finished React designs that your AI builds dashboards and admin pages with, as a skill or as an MCP server.

```bash
npx skills add samirmaikap/dashmason
```

Then ask your AI: *"Build a dashboard for a dental practice."* It picks the parts, places the files and fills in your data.

![A dashboard for a driving school: the lessons of six cars, what to sort out today, the driving tests and the figures of the week](pictures/driving-school.webp)

Claude Code made this page with this skill from one sentence: *"Build a dashboard for a driving school with six cars"*. The plan with the cars it drew itself, the rest are designs from here. All names and numbers are made up.

## What you get

- **62 parts for React,** each with a page about all its props: [side menu](parts/side-menu/README.md), [header](parts/header/README.md), [breadcrumbs](parts/breadcrumbs/README.md), [tabs](parts/tabs/README.md), [steps](parts/steps/README.md), [page numbers](parts/page-numbers/README.md), [accordion](parts/accordion/README.md), [search and filters](parts/search/README.md), [filter bar](parts/filter-bar/README.md), [form fields](parts/form-fields/README.md), [dropdown](parts/dropdown/README.md), [date and time](parts/date/README.md), [checkbox and radio](parts/choice/README.md), [switch](parts/switch/README.md), [slider](parts/slider/README.md), [tags](parts/tags/README.md), [file upload](parts/upload/README.md), [who may do what](parts/access/README.md), [button](parts/button/README.md), [menu](parts/menu/README.md), [board](parts/board/README.md), [stat card](parts/stat/README.md), [one figure](parts/stat-one/README.md), [this week and last week](parts/stat-versus/README.md), [against a goal](parts/stat-goal/README.md), [right now](parts/stat-live/README.md), [what it is made of](parts/stat-made-of/README.md), [is all well](parts/stat-well/README.md), [many figures](parts/stat-many/README.md), [bar chart](parts/bar-chart/README.md), [days and a goal](parts/bar-goal/README.md), [two weeks](parts/bar-versus/README.md), [many days](parts/bar-many/README.md), [won and lost](parts/bar-up-down/README.md), [best sellers](parts/bar-ranking/README.md), [how a total is built](parts/bar-build/README.md), [what is usual](parts/bar-spread/README.md), [line chart](parts/line-chart/README.md), [several lines](parts/line-several/README.md), [a whole year](parts/line-year/README.md), [what comes next](parts/line-next/README.md), [one area](parts/area-one/README.md), [areas on each other](parts/area-layers/README.md), [shares](parts/area-share/README.md), [a line to reach](parts/area-goal/README.md), [pie chart](parts/pie/README.md), [progress](parts/progress/README.md), [status label](parts/status/README.md), [avatar](parts/avatar/README.md), [table](parts/table/README.md), [list](parts/list/README.md), [tree](parts/tree/README.md), [calendar](parts/calendar/README.md), [map](parts/map/README.md), [bill lines](parts/bill/README.md), [file viewer](parts/viewer/README.md), [popup](parts/popup/README.md), [tooltip](parts/tooltip/README.md), [alert](parts/alert/README.md), [empty screen](parts/empty/README.md), [loading](parts/loading/README.md), [comments and chat](parts/chat/README.md).
- **Three sets that match,** Soft, Sheet and Two-tone, for every part. 28 designs with a look of their own come on top: Nest for 26 parts and Drums for stat card and bar chart.
- **One colour.** Set `--ui-brand` and every other colour follows, in light and in dark.
- **Your data, typed.** All designs of a part take the same props, so you change a design by changing one import.
- **No package to depend on.** The code lies in your project and belongs to you. It needs React 18 or 19 and nothing else.

## Three ways to use it

**As a skill,** for Claude Code, Codex, Cursor and others:

```bash
npx skills add samirmaikap/dashmason
```

**As an MCP server:**

```json
{ "mcpServers": { "dashmason": { "command": "npx", "args": ["-y","--allow-git=root","github:samirmaikap/dashmason","mcp"] } } }
```

**By hand:**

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

## Good to know

- It needs a browser from the second half of 2024 or later: Chrome 123, Safari 17.5, Firefox 128.
- With TypeScript it needs `"lib": ["ES2023", "DOM", "DOM.Iterable"]` or newer in `tsconfig.json`. New projects of Vite and Next.js have that.
- It is made for the web. Most parts work from 340 px wide. These need 720 px: who may do what, board, calendar, bill lines, file viewer and comments and chat. `list <part>` also names the designs that are not for a phone. All of them write from left to right only.

## Licence

[MIT](LICENSE). Use it at work, change it, sell what you build with it. What others made stands in [NOTICES.md](NOTICES.md).
