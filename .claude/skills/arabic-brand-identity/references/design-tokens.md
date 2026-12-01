# Design Tokens Reference

## Required Token Groups

- color.brand, color.neutral, color.semantic, color.surface
- typography.arabic, typography.latin, typography.numeric
- spacing.inlineStart / inlineEnd aware values
- radius, shadow, motion, breakpoint, zIndex
- component tokens for buttons, cards, inputs, navigation, messages

## RTL-aware tokens

Use logical, not just spatial, names: prefer `start`/`end` instead of `left`/`right` when the element's position is tied to the text direction (RTL/LTR).
