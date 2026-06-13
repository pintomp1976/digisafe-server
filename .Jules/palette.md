## 2026-06-13 - Form Label Structural Association
**Learning:** Discovered that forms in this project sometimes lack proper semantic associations, relying only on visual proximity of labels. Screen readers and general accessibility suffer when `for` and `id` bindings are missing.
**Action:** Always verify and explicitly add `for` and `id` bindings to structurally associate labels with inputs when creating or modifying forms in this Tailwind CSS-based project.
