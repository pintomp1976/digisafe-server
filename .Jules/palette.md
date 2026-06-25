## 2025-06-25 - Forms Missing ID and For Bindings
**Learning:** Found multiple forms in `public/index.html` relying purely on visual proximity for labels and inputs instead of explicit `id` and `for` bindings. This is a common accessibility issue that screen readers struggle with.
**Action:** Always ensure `for` and `id` attributes are explicitly defined on forms and labels to structurally associate them for proper accessibility.
