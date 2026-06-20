## 2024-05-24 - Explicit Form Label Associations
**Learning:** Found an accessibility issue pattern across forms in this app where labels and inputs were only visually proximate, lacking structural associations (`for` and `id` bindings).
**Action:** When adding or modifying form fields, always explicitly associate labels with inputs using `for` and `id` attributes to ensure compatibility with screen readers and improve keyboard accessibility.
