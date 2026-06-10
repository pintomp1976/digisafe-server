## 2024-05-17 - Missing form label structural bindings
**Learning:** The project's existing HTML code frequently relies on visual proximity to associate labels and form inputs rather than using proper structural HTML elements like `for` attributes on `<label>` elements matching with `id` attributes on `<input>` fields. This presents an accessibility issue.
**Action:** When creating or modifying forms in this Tailwind CSS-based project, explicitly add `for` and `id` bindings to structurally associate labels with inputs.
