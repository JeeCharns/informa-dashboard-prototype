# Project Instructions

## Build Style

- Always take a component-based approach for UI and feature work.
- Use centralized styles and shared components. If they do not exist, create them in an appropriate shared folder (e.g., `app/components/` and `app/styles/`).
- Follow scalable coding practices (SRP, LOGIC). Keep components and modules single-purpose.

## Verification

- Whenever a feature is implemented, add or update tests and run them. If tests are not set up in the area you touch, set up a minimal harness and document how to run it.
- Run linting where appropriate and fix issues before finalizing work.

## Documentation

- Document relevant decisions and usage details for future agents in the nearest README or inline docs.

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
