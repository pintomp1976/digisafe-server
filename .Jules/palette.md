## 2024-05-23 - Add Form Label Associations
**Learning:** In the DigiSafe application, multiple forms (contact and subscription) were missing proper label associations (`for` and `id` attributes). This makes the form inputs inaccessible to screen reader users who rely on the `<label>` context.
**Action:** Always ensure that every `<label>` element has a `for` attribute that exactly matches the `id` attribute of its corresponding input element.
