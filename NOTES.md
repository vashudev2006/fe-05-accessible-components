# FE-03 Notes

I built three accessible primitives in `playground/`:

- modal dialog
- tabs
- disclosure

## What I implemented

- The modal opens from a trigger button, traps focus while open, closes with Escape, and restores focus to the trigger after close.
- The tabs use the WAI-ARIA tab pattern with `role="tablist"`, `role="tab"`, `role="tabpanel"`, and roving tabindex for arrow-key navigation.
- The disclosure uses a semantic button with `aria-expanded` and a linked region so the content can be toggled without extra wrapper noise.

## Keyboard checks

- Modal: Tab, Shift+Tab, Escape
- Tabs: Arrow keys, Home, End
- Disclosure: Enter and Space on the toggle button

## Gaps versus shadcn/ui

- This version is intentionally smaller and does not include the broader variant system, theme integration, or composable slot patterns that shadcn/ui typically provides.
- The visual polish is lighter on purpose, so there is less built-in animation and fewer layout options than the shadcn/ui equivalents.
- The focus trap and tab roving logic are implemented directly in the component code here, while shadcn/ui generally wraps that behavior in a more established reusable pattern.
