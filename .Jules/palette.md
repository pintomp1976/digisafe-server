## 2024-05-18 - Form Accessibility Pattern
**Learning:** Found an existing contact form without explicit `id`/`for` label bindings and missing required indicators. This seems to be a common missing pattern in basic Tailwind CDN templates.
**Action:** When inspecting forms in this project, proactively check if `<label>` tags correctly use the `for` attribute referencing an exact `id` on the input. Ensure `required` attributes are paired with visual indicators.
