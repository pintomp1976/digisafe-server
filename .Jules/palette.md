# Palette's UX Journal

## 2024-03-20 - Contact Form Input Accessibility
**Learning:** Found multiple form inputs in the main contact form missing programmatic label associations (`for`/`id` linking). This makes the form difficult for screen readers to interpret and harder for mobile users to tap labels to focus inputs. Also, required fields had `required` attributes but lacked explicit visual indicators.
**Action:** Always ensure 1:1 `for`/`id` linking between labels and inputs, and use clear visual indicators (like `*`) for required fields alongside HTML5 validation.
