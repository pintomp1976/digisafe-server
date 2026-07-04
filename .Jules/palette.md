## 2024-05-15 - Explicit Form Label Association
**Learning:** Relying on visual proximity for form labels in Tailwind UI components leaves screen readers unable to correctly identify form fields, making the forms inaccessible.
**Action:** Always add explicit `id` attributes to form fields and associate them with their `<label>` using the `for` attribute.
