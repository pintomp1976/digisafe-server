## 2026-06-15 - [Label Bindings Missing]
**Learning:** The application's Tailwind-based forms (e.g., the contact form) rely on visual proximity of labels to inputs rather than structural HTML bindings (`id` and `for` attributes). This breaks screen reader accessibility and reduces click target sizes.
**Action:** When working on forms in this project, explicitly add `for` and `id` bindings to associate labels with inputs.
