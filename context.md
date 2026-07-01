# Project Context

This repo is a Next.js App Router app using TypeScript and Tailwind CSS v4.

## What this page is

- Homepage for Greenfield International School
- Reference mockup is [`UI Design/home.png`](/mnt/699afa19-ca49-457f-ba8a-a7ade51f0d83/Web%20Projects/NextJS%20-%20Linux/school-business-web/UI%20Design/home.png)
- The implementation is component-based and uses reusable sections:
  - `components/Header.tsx`
  - `components/Hero.tsx`
  - `components/QuickLinks.tsx`
  - `components/AboutStats.tsx`
  - `components/EventsSection.tsx`
  - `components/FloatingActions.tsx`
  - `components/Icon.tsx`

## Theme

- All color tokens live in [`lib/theme.css`](/mnt/699afa19-ca49-457f-ba8a-a7ade51f0d83/Web%20Projects/NextJS%20-%20Linux/school-business-web/lib/theme.css)
- The JS theme object lives in [`lib/theme.ts`](/mnt/699afa19-ca49-457f-ba8a-a7ade51f0d83/Web%20Projects/NextJS%20-%20Linux/school-business-web/lib/theme.ts)
- Font is set to `Geist` in [`app/layout.tsx`](/mnt/699afa19-ca49-457f-ba8a-a7ade51f0d83/Web%20Projects/NextJS%20-%20Linux/school-business-web/app/layout.tsx)

## Image assumptions

- Hero and section imagery are assumed to exist in `public/`
- Current hero CSS points to `/hero-home.jpg`
- If a different filename is used later, update the hero background in `app/globals.css`

## Notes for continuation

- The layout is intentionally simple and DRY, with shared data in `lib/site.ts`
- Existing custom components from the earlier version were removed
- If more sections are added later, keep the same pattern: data in `lib/site.ts`, visuals in small components, tokens in `lib/theme.css`
- Current responsive behavior collapses the desktop cards into stacked mobile layouts

## Verification

- `npm run lint` passes
- `npm run build` previously hit a Turbopack sandbox limitation while processing CSS, not a lint/type issue
