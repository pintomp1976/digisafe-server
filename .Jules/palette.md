## 2024-05-27 - Icon-only buttons accessibility
**Learning:** Several icon-only buttons (like modal close buttons and mobile menu toggle) were missing ARIA labels, making them invisible or confusing to screen readers.
**Action:** Always ensure icon-only buttons have an `aria-label` describing their action and use `focus-visible` styles so keyboard users can see when they are focused.
