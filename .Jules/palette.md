## 2024-05-21 - Form Accessibility
**Learning:** Found an accessibility issue pattern specific to this app where form `<label>` elements lack `for` attributes to programmatically associate them with their respective `<input>` elements, making it difficult for screen readers to announce input context.
**Action:** Always verify label-input associations using `for` and `id` attributes when building or updating forms in this app.
