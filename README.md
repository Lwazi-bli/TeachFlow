# BookForge Studio

BookForge Studio is a professional writing, design, and AI illustration platform built with Next.js 15, TypeScript, Tailwind, React Three Fiber, and Supabase-ready architecture.

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.local.example` to `.env.local` and fill keys for production APIs.

## Implemented modules

- Foundation: dashboard, project creation, auth (guest/login/signup), Microsoft-style shell, static 3D desk + book.
- Writing engine: TipTap rich text editor, spell/grammar check, smart punctuation, auto-complete, autosave/version snapshots, translation.
- Character consistency engine: multi-step creator, DNA extraction, expression/pose library, scene generator with consistency score, batch generation flow.
- Design control: theme builder, typography controls, layout master, ornamental library.
- Preview/export: device previewer, flipbook mode, preflight, PDF/ePub export APIs, KDP checks.
- Business logic: subscription tiers, ink credits, free-tier limits, watermarking for free exports.

## Supabase schema

Schema is in `supabase/schema.sql`.
