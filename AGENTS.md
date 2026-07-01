# AGENTS.md

## General Rules
1. **Always ask the user** if there is any ambiguity or conflict between the prompt and existing project context before starting implementation.

## Coding Rules
1. **DRY** — Don't duplicate logic or markup. If the same JSX/logic block appears 2+ times, extract it into a component, hook, or helper function.

2. **No hardcoded strings** — Use constants from `lib/constants.ts` for:
   - Site config (name, tagline, contact info, social links)
   - UI copy reused in 2+ places (button labels, error/empty states, headings)
   - Magic numbers used in 2+ places (breakpoints, limits, durations)
   
   Don't constant-ize one-off text that appears exactly once in the codebase — that adds an indirection layer without DRY benefit.

3. **Escape ambiguous JSX text** — Wrap text containing parentheses, apostrophes, or quotes in `{"..."}` to avoid unescaped-entity lint errors:
```jsx
   // Wrong
   <p>Something (something in braces)</p>
   // Right
   <p>{"Something (something in braces)"}</p>
```

## Styling Guide
1. **Default to Tailwind.** Use `global.css` only per rules 3–4 below.

2. **Shared inline styles** — If 2+ elements in the same file need identical Tailwind class strings, extract them into a JS variable at the top of the component file (not a separate shared file unless used across components — see rule 3).

3. **When to use `global.css` instead of Tailwind:**
   - Advanced CSS features Tailwind can't express cleanly: animations/keyframes, complex pseudo-classes (`:has()`, multi-level `:not()`), pseudo-elements (`::before`/`::after`) with non-trivial content
   - Classes used across multiple components or site-wide, tied to UI scale/branding (e.g. `.btn-primary`, `.card-shell`) — centralizing these means a palette or sizing change only requires editing one class definition

4. **Icons** — Use Bootstrap Icons (node module) as inline classes:
```jsx
   <i className="bi bi-check"></i>
```

## Project Conventions

- **Brand colors**: Define in `tailwind.config.ts` theme (e.g. `brand-navy`, `brand-gold`) — don't hardcode hex values in `className`.

- **File naming**:
  - Components: `PascalCase.tsx` (e.g. `Footer.tsx`, `NavBar.tsx`)
  - Utilities, hooks, constants, lib files: `kebab-case.ts` (e.g. `lib/constants.ts`, `hooks/use-scroll-position.ts`)

- **`'use client'`**: Default to server components. Only add `'use client'` when the component uses React hooks (`useState`, `useEffect`, etc.), event handlers (`onClick`, `onChange`, etc.), or browser-only APIs (`window`, `localStorage`, etc.). If a component is purely presentational/static, leave it as a server component.