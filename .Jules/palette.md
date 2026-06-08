## 2026-06-07 - [Accessible Toggle Buttons]
**Learning:** Found a missing pattern for accessible toggle buttons (like mobile menus) where ARIA attributes `aria-expanded` and `aria-controls` were omitted, and focus indicators were absent.
**Action:** Always ensure interactive elements that toggle visibility of other elements use `aria-expanded`, `aria-controls`, and have distinct focus styles for keyboard navigation.
