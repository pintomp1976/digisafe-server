## 2026-05-30 - ARIA State Sync in Vanilla JS
**Learning:** When adding `aria-expanded` to toggle buttons in this vanilla JS app, it's critical to sync the ARIA state with the CSS class state (`hidden`). The return value of `classList.toggle()` provides a clean boolean to track this state without extra queries.
**Action:** Always capture the boolean return of `classList.toggle()` when updating ARIA attributes on interactive elements in this app.
