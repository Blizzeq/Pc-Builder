# PC Builder

PC Builder is a Supabase-backed PC component configurator. It ranks compatible parts from a shared Supabase project using `pc_builder_*` table prefixes, so the database can also host unrelated projects safely.

## Stack

- Next.js App Router
- React
- Tailwind CSS
- shadcn/Radix primitives
- Supabase catalog tables

## Local Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Create `.env.local` from `.env.example` and fill in:
   ```sh
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   ```
3. Run the app:
   ```sh
   npm run dev
   ```

## Supabase

This app expects these public-read catalog tables:

- `pc_builder_processors`
- `pc_builder_graphics_cards`
- `pc_builder_motherboards`
- `pc_builder_ram_kits`
- `pc_builder_power_supplies`
- `pc_builder_ssds`
- `pc_builder_hdds`
- `pc_builder_cases`

The catalog is read-only from the browser. Writes should be handled through controlled migrations or admin tooling only.

## Usage

Adjust total budget, per-component price caps, and priority sliders. The app then recommends a compatible build, shows category alternatives, and explains impossible or too-tight constraints.

