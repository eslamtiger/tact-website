# Motion System Reference

## Core Motion Principles

1. **Purposeful Motion**: Motion must serve a clear function, such as guiding the user’s attention, clarifying the relationship between components, providing immediate feedback, or improving the perceived quality of the experience. Avoid random or purely decorative motion.
2. **Animation Consistency**: Use standardized duration and easing values to reduce distraction and make the interface feel like a cohesive, connected system.
3. **RTL-First Considerations**: In Arabic interfaces, horizontal motion must be mirrored correctly, including entering from the right, exiting to the left, and moving indicators and scrolling behavior from right to left.

## Motion Tokens

Build the motion system around clearly defined and consistent durations:

* **Instant**: `100ms` for hover, active, focus, and press-state effects.
* **Micro**: `150ms` for small components such as checkboxes, switches, and ripple effects.
* **Component**: `220ms` for dropdown transitions, accordions, and tabs.
* **Page**: `340ms` for larger transitions such as modals, drawers, and page changes.
* **Hero**: `700ms` for cinematic visual effects during the initial page load.

## Easing and Motion Tone

* **Enter (Ease-Out)**: `cubic-bezier(0.16, 1, 0.3, 1)` for elements entering the viewport.
* **Exit (Ease-In)**: `cubic-bezier(0.7, 0, 1, 0.84)` for elements leaving the viewport.
* **Interactive Transition (Ease-In-Out)**: `cubic-bezier(0.65, 0, 0.35, 1)` for transitions between interactive states.
* **Spring Motion**: Use for tactile, gentle, and responsive interactive motion effects.

## Accessibility and Performance

* **Reduced Motion**: Always respect the `prefers-reduced-motion` setting. Disable complex motion effects, or replace them with simple instant fades, to avoid causing dizziness or distracting users with accessibility needs.
* **Performance Protection**: Avoid animating properties that trigger layout recalculation, such as `width`, `height`, `margin`, `top`, and `left`. Always rely on `transform` and `opacity` for performant motion.