## 2026-06-18 - Form Accessibility Linkages
**Learning:** Adding explicit `for`/`id` bindings is important for the forms in this app, as the existing codebase often relies only on visual proximity of labels. Wrapping the inputs with a label implicitly pairs them as well, but `for` and `id` linkage ensures consistency and better screen reader support.
**Action:** When updating or creating new forms, double check all inputs have associated descriptive labels mapped structurally via `for` and `id` attributes.
