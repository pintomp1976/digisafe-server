## 2024-06-21 - [Form Label Structural Associations]
**Learning:** Found multiple forms in `public/index.html` where labels lacked the `for` attribute and inputs lacked `id` attributes. This breaks structural associations for screen readers, meaning users would have limited context when navigating forms. Furthermore, clicking on labels would not focus the respective inputs.
**Action:** Always add matching `id` attributes to inputs and `for` attributes to corresponding labels to structuralize label-input associations, ensuring proper accessibility.
