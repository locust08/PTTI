# PTTI Microsite

Microsite for PTTI tuition services in Malaysia, built with Next.js App Router, `shadcn/ui`, Lucide React, and Doppler-managed local environment variables.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- `shadcn/ui`
- Lucide React
- Doppler CLI

## Local setup

1. Log in to Doppler:

```bash
doppler login
```

2. Confirm the workspace is scoped to this folder:

```bash
doppler setup --project ptti-home-page --config dev_personal
```

3. Run the app:

```bash
npm run dev
```

The npm scripts already run through `doppler run -- ...`, so the app always starts with Doppler in front of it.

If your Doppler session has expired, the local scripts now fall back to plain command execution so this repo can still boot for local development. Re-authenticate when you need fresh secrets:

```bash
doppler login
doppler setup --project ptti-home-page --config dev_personal
```

## Available routes

- `/`
- `/about-us`
- `/courses`
- `/blog-news`
- `/our-tutors`
- `/contact-us`
- `/success-stories`

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

## Stitch source references

Downloaded Stitch HTML and screenshot references are stored in:

- `stitch-downloads/html/`
- `stitch-downloads/screenshots/`

These files were used as the source context for recreating the requested screens as reusable Next.js pages.
