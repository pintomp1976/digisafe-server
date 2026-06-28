## 2024-05-15 - Explicit Structural Form Associations
**Learning:** In Tailwind CSS-based applications, relying on visual proximity between `<label>` and `<input>` tags without explicit `for` and `id` bindings degrades accessibility for screen readers and breaks keyboard navigation (e.g., clicking the label fails to focus the input).
**Action:** Always verify that every `<label>` tag explicitly structurally associates with its corresponding input using a `for` attribute and a matching `id` attribute, rather than only utilizing structural layout.
