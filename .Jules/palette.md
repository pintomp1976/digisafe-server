## 2024-03-14 - Explicit Label Binding in Tailwind Forms
**Learning:** Found that some Tailwind forms in this project relied on visual proximity for labels instead of structural HTML association (`for`/`id`). Screen readers require explicit bindings to correctly announce inputs.
**Action:** Always ensure `for` and `id` attributes are explicitly paired on form elements within this application.
