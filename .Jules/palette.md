## 2024-06-30 - Modal Close Button Accessibility
**Learning:** Found multiple modals using '×' text characters as close buttons without ARIA labels, creating screen reader dead ends.
**Action:** When adding close buttons, use standard unicode characters or icons paired with an explicit `aria-label='Close'`.
