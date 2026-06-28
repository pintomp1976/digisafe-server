## 2024-06-29 - Explicit Label Association

**Learning:** Forms in this project frequently rely on visual proximity to associate labels with inputs (e.g., placing `<label>` immediately above `<input>`). While visually clear, this causes a major accessibility issue for screen readers which cannot determine which label belongs to which field. Also, clicking the label text doesn't focus the input when they are not structurally linked.

**Action:** Whenever reviewing or creating forms, ensure explicit binding by adding a `for` attribute on the `<label>` and a matching `id` on the `<input>`, `<select>`, or `<textarea>`. Do not assume proximity is enough for accessibility.
