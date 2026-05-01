# PC Builder

PC Builder is a production-ready web app for assembling compatible, value-aware PC builds. It combines a Supabase-backed component catalog with a profile-based recommendation engine, so users can tune a build for gaming, workstation, creator, budget, quiet, or balanced use cases instead of comparing isolated component scores manually.

## Highlights

- Whole-build optimizer with compatibility, budget, value, and profile-fit scoring.
- Build profiles for `balanced`, `gaming`, `workstation`, `creator`, `budget`, and `quiet` setups.
- Optional HDD logic: SSD-first by default, archive storage only when the selected profile or user preference calls for it.
- Currency display for PLN, EUR, and USD.
- Selectable alternatives that lock a chosen part and recalculate dependent components.
- Shareable plain-text build summary via the copy action.
- Responsive dark/light interface built with Tailwind CSS and shadcn/Radix primitives.
- Deterministic recommendation QA scripts with scenario baselines.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/Radix UI primitives
- Supabase JavaScript client
- ESLint flat config
- `tsx` for recommendation quality scripts

## Getting Started

Install dependencies:

```sh
npm install
```

Create `.env.local` from `.env.example` and provide the public Supabase project credentials:

```sh
cp .env.example .env.local
```

```sh
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Run the development server:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Public Supabase project URL used by the browser client. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Public anonymous key for read-only catalog access. |

The app intentionally does not ship hard-coded Supabase fallback credentials. Missing environment variables fail fast so production deployments do not silently point at the wrong backend.

## Supabase Catalog

PC Builder expects these public-read catalog tables:

- `pc_builder_processors`
- `pc_builder_graphics_cards`
- `pc_builder_motherboards`
- `pc_builder_ram_kits`
- `pc_builder_power_supplies`
- `pc_builder_ssds`
- `pc_builder_hdds`
- `pc_builder_cases`

Catalog reads use explicit column lists instead of `select("*")` to avoid exposing future private columns by accident. Browser access should stay read-only; catalog writes should go through controlled migrations, admin tooling, or a trusted backend path.

## Recommendation Engine

The optimizer evaluates complete build candidates rather than adding independent part scores. It balances:

- technical compatibility across CPU, motherboard, RAM, PSU, storage, and case constraints;
- profile fit for the selected use case;
- value per budget;
- CPU/GPU budget balance;
- current platform preference for mid/high budgets;
- SSD-first storage behavior;
- reasonable PSU headroom without overspending.

The UI exposes diagnostics such as budget utilization, profile fit, value score, warnings, and a short explanation of why the current build was selected.

## Quality Checks

Run the standard project checks before shipping:

```sh
npm run lint
npm run build
npm audit --json
```

Recommendation-specific checks:

```sh
npm run recommend:report
npm run recommend:check
npm run recommend:update-baseline
```

- `recommend:report` prints scenario output and writes `.recommendation-report.json`.
- `recommend:check` validates quality gates and compares output with `scripts/recommendation-baseline.json`.
- `recommend:update-baseline` refreshes the tracked baseline after intentional optimizer or catalog changes.

Covered scenarios:

- `gaming_5000`
- `gaming_8500`
- `gaming_12000`
- `workstation_8500`
- `creator_10000`
- `quiet_7000`
- `budget_4000`
- `balanced_default`

## Production Notes

- Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the hosting provider before deployment.
- `npm audit --json` should report `0` vulnerabilities.
- Next.js is currently pinned to `16.3.0-canary.7` because the available stable releases still included a vulnerable transitive `postcss` version. Move back to a stable Next.js release once the patched dependency is available there.
- Supabase security advisors should be reviewed before treating the whole shared project as production-safe. The `pc_builder_*` catalog tables are intentionally readable with the public anonymous key only if the catalog is meant to be public.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server. |
| `npm run build` | Build the production bundle and run the Next.js type checks. |
| `npm run start` | Serve a production build locally. |
| `npm run lint` | Run ESLint. |
| `npm run recommend:report` | Print and persist recommendation scenario results. |
| `npm run recommend:check` | Validate recommendation quality gates and baseline expectations. |
| `npm run recommend:update-baseline` | Refresh the recommendation baseline intentionally. |
