# hookhub — MVP Spec

## 1. Overview

Hookhub is a browsing site for cool, open-source Claude Code hooks that live
in GitHub repositories. The MVP goal is simple: let a visitor land on the
page and see what hooks exist, with enough info to decide whether to click
through to the source repo.

## 2. MVP Scope

**In scope:**
- A single main page rendering all hooks in a responsive grid.
- Each hook card shows: name, category (as a badge/tag), short description,
  and a link out to the GitHub repo.
- A fixed, curated set of hooks, stored as static data in the repo.

**Explicitly out of scope for MVP:**
- Search, filtering, or sorting.
- User submission form / "add your hook" flow.
- Internal per-hook detail pages.
- Authentication, admin, or moderation tooling.
- Backend, database, or live GitHub API fetching.
- Ratings, stars/popularity sync, or comments.

## 3. Data Model

```ts
interface Hook {
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string; // full URL to the GitHub repository
}
```

## 4. Category Taxonomy (starter set)

A fixed union type, small enough to reason about, broad enough to cover the
kinds of hooks people actually build:

```ts
type HookCategory =
  | "Security"      // e.g. blocking dangerous ops, prompt-injection scanning
  | "Notifications" // sound/desktop alerts on Stop, Notification events
  | "Formatting"    // auto-format/lint on PostToolUse
  | "Testing"       // run tests on file changes
  | "Git"           // commit/branch automation
  | "Logging"       // event/audit logging
  | "Productivity"  // general workflow automation
  | "Other";
```

## 5. Data Source

- Static TypeScript module, `data/hooks.ts`, exporting a `Hook[]` array.
- Populated by hand initially (curated list) — no fetching, no build step.
- This is the seam to swap later if hookhub grows into live GitHub discovery
  or a real backend — that swap is explicitly future work, not part of this
  spec.

## 6. UI / Page Structure

- Replace the default `app/page.tsx` starter template with the hookhub home
  page.
- Responsive CSS grid (Tailwind) of hook cards — reuse the existing
  Tailwind v4 theme tokens already set up in `app/globals.css` rather than
  inventing new colors.
- Each card: hook name (heading), category badge, description text, and the
  whole card (or a clear "View on GitHub" link) as an external link
  (`target="_blank" rel="noopener noreferrer"`) to `repoUrl`.
- No client-side interactivity required for MVP — this can be a plain server
  component.

## 7. Tech Stack

Next.js 16.3.0 (App Router), React 19, TypeScript, Tailwind CSS v4 (via
`@theme inline` in `app/globals.css`, no separate config file), ESLint flat
config. No new dependencies needed for this MVP.

Note: Next.js 16 introduces App Router APIs/conventions that may differ from
older training data — check `node_modules/next/dist/docs/01-app/` before
implementing routes, layouts, or data fetching for this spec.
