## 2024-03-24 - Form Label Association Pattern
**Learning:** This app's Tailwind-based UI components sometimes rely only on visual proximity between `<label>` and `<input>` elements rather than explicit structural association. This causes significant accessibility issues, as screen readers cannot correctly announce the purpose of the input fields.
**Action:** Always verify and explicitly add `for` and `id` bindings when creating or modifying forms in this codebase to ensure structural association and proper ARIA compliance.
