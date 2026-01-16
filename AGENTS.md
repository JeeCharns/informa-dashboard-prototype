# Agent Guidelines

## Core Principles

- Always take a component-based approach; split UI and logic into reusable components.
- Use centralized styles and shared components. If a shared style/component does not exist, create it in an appropriate shared folder (e.g., a `components/` or `styles/` directory under `app/`).
- Follow best practices for scalability (SRP, LOGIC). Keep components focused and composable.

## Quality Gates

- Tests must be written and run whenever a feature is implemented. If no test harness exists for the area you touch, add one and document the command used.
- Run linting when appropriate and ensure it passes (`npm run lint` if available).

## Documentation

- Document any new patterns, components, or architectural decisions in the relevant README or inline docs so future agents can follow the same conventions.
- Update this file if new workflow rules or shared locations are introduced.

## Next.js App Router

This project uses Next.js App Router. Follow these rules:

### Client Components

- Components that use event handlers (`onClick`, `onChange`, etc.) or React hooks (`useState`, `useEffect`, etc.) **must** have `"use client"` at the top of the file.
- Always add `"use client"` before any imports when creating interactive components.
- Server Components (the default) cannot pass event handlers to child components.

### CSS Imports

- In `globals.css`, all `@import` statements must come **before** `@import "tailwindcss"`.
- External font imports (like Google Fonts) should be the first imports in the file.

## Tailwind CSS

When writing Tailwind CSS classes, always use canonical/shorthand syntax:

### Opacity modifiers

- Use `border-black/8` instead of `border-black/[.08]`
- Use `bg-black/4` instead of `bg-black/[.04]`
- Use `text-white/50` instead of `text-white/[.5]`

### Arbitrary width values

- Use `w-39.5` instead of `w-[158px]` when the value maps to a Tailwind spacing unit
- Tailwind v4 supports decimal spacing values (e.g., `w-39.5` = 158px)

### General rule

Prefer Tailwind's built-in classes over arbitrary value syntax `[...]` whenever possible.
