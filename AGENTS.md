<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:portfolio-design-tokens -->

## Locked Color Palette (Project-Wide Rule)

Always preserve the Swiss-editorial monochrome + cobalt palette defined in `src/app/globals.css`. Do NOT introduce purple/teal neon gradients or unapproved accent colors.

- **Dark Mode (`[data-theme="dark"]`)**:
  - `--bg`: `#0A0A0C`
  - `--surface`: `#111114`
  - `--surface-2`: `#18181C`
  - `--text`: `#F4F4F5`
  - `--muted`: `#A1A1AA`
  - `--accent`: `#E4E4E7` (`--accent-soft`: `rgba(255, 255, 255, 0.06)`)
  - `--accent-2`: `#60A5FA` (`--accent-2-soft`: `rgba(96, 165, 250, 0.1)`)
  - `--border`: `rgba(255, 255, 255, 0.09)` / `--border-strong`: `rgba(255, 255, 255, 0.18)`
  - `--nav-bg`: `rgba(10, 10, 12, 0.86)`
  - `--cta-bg`: `#F4F4F5` / `--cta-text`: `#09090B`
- **Light Mode (`[data-theme="light"]`)**:
  - `--bg`: `#FAFAFA`
  - `--surface`: `#FFFFFF`
  - `--surface-2`: `#F4F4F5`
  - `--text`: `#09090B`
  - `--muted`: `#52525B`
  - `--accent`: `#18181B` (`--accent-soft`: `rgba(0, 0, 0, 0.05)`)
  - `--accent-2`: `#2563EB` (`--accent-2-soft`: `rgba(37, 99, 235, 0.08)`)
  - `--border`: `rgba(9, 9, 11, 0.09)` / `--border-strong`: `rgba(9, 9, 11, 0.18)`
  - `--nav-bg`: `rgba(250, 250, 250, 0.88)`
  - `--cta-bg`: `#09090B` / `--cta-text`: `#FAFAFA`
- **Dedicated Brand/Surface Colors**:
  - ABB Wordmark: `#FF000F`
  - Digital Business Card Matte Base: `#0C0C0F` (front) / `#101014` (back)
  - Project Blueprint Canvas: `#0F0F12`

Always use CSS variables (`var(--bg)`, `var(--surface)`, `var(--text)`, `var(--accent-2)`, etc.) in all components so both themes stay synchronized.

<!-- END:portfolio-design-tokens -->
