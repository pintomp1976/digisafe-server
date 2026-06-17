## 2026-06-17 - Explicit Label Binding Pattern
**Learning:** Found that this application's forms occasionally rely on visual proximity to associate labels with inputs rather than explicit structural bindings (e.g. `for` and `id` attributes).
**Action:** Always explicitly bind labels to inputs using the `for` attribute matching the input `id` when modifying or creating forms in this project to ensure screen reader accessibility and increase click targets.
