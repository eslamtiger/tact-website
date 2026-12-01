# Motion System Audit — Visual Identity

Use this checklist to verify that the motion system behind the visual identity is consistent, accessible, RTL-aware, performant, and production-ready.

---

## Motion Tokens

* [ ] Motion durations are clearly defined for:

  * `instant`
  * `micro`
  * `component`
  * `page`
  * `hero`
* [ ] Easing tokens are clearly defined for:

  * `ease-out`
  * `ease-in`
  * `ease-in-out`
  * `spring`
* [ ] Motion tokens are used consistently across the entire project.
* [ ] There are no random duration values for the same interaction type.
* [ ] Similar interactions use the same duration and easing.
* [ ] Motion values are centralized in design tokens, not hardcoded inside components.
* [ ] Motion tokens support both light and dark visual modes when needed.
* [ ] Long cinematic animations are limited to first-load or high-impact moments only.

---

## RTL Motion Rules

* [ ] Horizontal animations are mirrored correctly in RTL.
* [ ] Elements enter from the right in RTL layouts.
* [ ] Elements exit toward the left in RTL layouts.
* [ ] Swipe directions are correct for RTL interactions.
* [ ] Drawer and sidebar animations open from the correct side.
* [ ] Carousel movement respects RTL direction.
* [ ] Breadcrumb and stepper animations follow right-to-left progression.
* [ ] Directional icons animate in the correct mirrored direction.
* [ ] Motion behavior is tested in both `dir="rtl"` and `dir="ltr"` contexts.

---

## Accessibility

* [ ] `prefers-reduced-motion` is fully supported.
* [ ] Reduced-motion alternatives are clear, usable, and practical.
* [ ] Critical information is not communicated through motion alone.
* [ ] Animations do not block reading or interaction.
* [ ] Animations do not delay access to primary content.
* [ ] No fast flashing, flickering, or strobing effects are used.
* [ ] Motion does not create dizziness, disorientation, or unnecessary visual fatigue.
* [ ] Loading animations have accessible text or ARIA states where appropriate.
* [ ] Success, error, and validation animations are paired with visible text feedback.
* [ ] User-triggered animations can be reduced or avoided.

---

## Performance

* [ ] Animations primarily use `transform` and `opacity`.
* [ ] Layout-triggering properties are not animated, including:

  * `width`
  * `height`
  * `top`
  * `left`
  * `right`
  * `bottom`
  * `margin`
  * `padding`
* [ ] No more than `5` animations run simultaneously in the same viewport.
* [ ] `will-change` is used carefully and only on actively animated elements.
* [ ] JavaScript-driven animations use `requestAnimationFrame`.
* [ ] Scroll reveal animations use `IntersectionObserver`, not continuous scroll listeners.
* [ ] Mouse effects are disabled on touch devices.
* [ ] Heavy motion libraries are avoided unless clearly justified.
* [ ] Simple interactions use CSS transitions or CSS animations where possible.
* [ ] Animation frame rate remains close to `60fps` on mid-range devices.
* [ ] Motion is tested on real mobile devices, not only desktop browsers.
* [ ] Expensive blur, glow, and backdrop effects are limited to small areas.

---

## Documentation

* [ ] Every animation type is documented with:

  * Purpose
  * Technique
  * Duration
  * Easing
  * Trigger state
  * Reduced-motion behavior
  * RTL behavior
* [ ] Reduced-motion alternatives are documented for every major animation.
* [ ] RTL rules are documented for every horizontal animation.
* [ ] Motion tokens are documented for designers and developers.
* [ ] Usage guidelines explain when each motion pattern should and should not be used.
* [ ] Component-level animation behavior is documented in the component library.
* [ ] Motion examples are available for common UI patterns:

  * Button feedback
  * Modal transition
  * Drawer transition
  * Page transition
  * Toast animation
  * Scroll reveal
  * Tab indicator
  * Loading state
  * Success confirmation
  * Error validation feedback

---

## Motion Quality Checklist

* [ ] Motion feels intentional, not decorative noise.
* [ ] Motion helps guide attention.
* [ ] Motion confirms user actions clearly.
* [ ] Motion improves perceived quality without slowing the interface.
* [ ] Motion timing feels consistent across the product.
* [ ] Motion direction respects Arabic RTL behavior.
* [ ] Motion does not harm readability.
* [ ] Motion does not interfere with forms, navigation, or primary actions.
* [ ] Reduced-motion mode still feels polished.
* [ ] The final experience feels smooth, premium, accessible, and fast.

---

## Final Release Gate

The visual identity motion system is production-ready only when:

* [ ] Motion tokens are centralized and consistently used.
* [ ] RTL motion rules are fully implemented.
* [ ] `prefers-reduced-motion` is supported across all animated experiences.
* [ ] Performance remains smooth on mobile and mid-range devices.
* [ ] No animation causes layout shift.
* [ ] No animation blocks reading, navigation, or conversion.
* [ ] Motion documentation is complete and usable by both designers and developers.

---

# Final Rule

Motion should clarify, guide, confirm, and delight.

It must never slow users down, distract from content, or break accessibility.

**Purpose first. Performance always. RTL correctly.**