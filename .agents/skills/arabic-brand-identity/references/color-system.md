# Color System Reference

## Color System
Build Primary, Secondary, Neutral, Semantic, and Surface palettes. Strictly separate the Brand Color from Status Colors (success/warning/error) to avoid confusing the user.

## Naming Conventions
Do not use descriptive color names (e.g., `light-blue` or `dark-red`). Use a numeric scale system for global tokens like `primary-500`, `neutral-900`.
For Semantic Tokens, use names that reflect their function rather than their color, such as: `bg-surface-primary`, `text-on-brand`, or `border-error`.

## Interactive States (State Colors)
Adopt a consistent mathematical/visual rule for generating interaction colors (Hover, Pressed, Disabled):
* **Hover:** Darken the base color by 8-12% in light mode, and Lighten it in dark mode.
* **Pressed:** Darken further (or lighten further in dark mode) to increase the sense of depth/pressure.
* **Disabled:** Use Neutral gray scales with Opacity reduced to 30-40% to clearly indicate disabled elements.

## Gradients Guidelines
Avoid harsh transitions. Use analogous color stops or control color stops to make them look natural. Direct the gradient lighting in a way that matches the overall lighting angle of the interface.

## Accessibility
Ensure color contrast complies with WCAG 2.1 standards (at least AA level, and preferably AAA for small text) for text, buttons, links, and states. Do not rely on color alone to communicate status (use supporting icons or helper text).

## GCC/MENA Cultural Sensitivity
Avoid shallow cultural overgeneralization. Some colors carry national (flag colors), religious, or political connotations in specific contexts and events within the region. If the use of a certain color is sensitive or event-related, mark the decision as requiring **Human Review** before approval.

## Dark Mode
Do not just invert colors automatically. 
* Reduce the saturation (Desaturation) of primary colors to avoid eye strain.
* Design surfaces using dark grays/charcoal rather than pure black `#000000`.
* Use the concept of Elevation by lightening the surface color as it gets closer to the user to indicate depth, rather than relying on harsh shadows.
