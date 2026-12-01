# Visual Design Directions — Reference

This reference defines advanced visual design directions for modern Arabic-first web interfaces.

The goal is not to follow trends blindly. Each visual direction must improve depth, hierarchy, memorability, interaction quality, and brand expression without harming readability, accessibility, RTL behavior, or performance.

---

# Core Visual Directions

## 1. Advanced Glassmorphism

Glassmorphism in modern design is not just blur and transparency.

A high-quality glass effect should use:

* Multiple layers with different transparency levels.
* Subtle glass borders.
* Soft shadows below the glass layer.
* Controlled blur, usually `12px–16px`, for better performance.
* `backdrop-filter` only on small surfaces.
* Strong text contrast above glass backgrounds.
* Reduced blur on mobile and low-power devices.

## Performance Rule

Avoid large glass layers. Do not apply `backdrop-filter` to areas larger than approximately `400px × 400px`.

```css id="r7cgpe"
.glass {
  background: hsl(0 0% 100% / 0.08);
  backdrop-filter: blur(12px);
  border: 1px solid hsl(0 0% 100% / 0.12);
  border-radius: var(--radius-xl);
  box-shadow: 0 8px 32px hsl(0 0% 0% / 0.12);
}

@supports not (backdrop-filter: blur(12px)) {
  .glass {
    background: hsl(0 0% 100% / 0.92);
  }
}

@media (prefers-reduced-transparency: reduce) {
  .glass {
    backdrop-filter: none;
    background: var(--color-surface);
  }
}
```

## Usage Rules

* Use glass for cards, floating panels, hero overlays, command palettes, and small navigation surfaces.
* Avoid glass behind dense Arabic text unless contrast is verified.
* Avoid using glass as the only visual identity.
* Use glass sparingly in dashboards and form-heavy screens.

---

## 2. Mesh Gradients

Mesh gradients add organic depth and a premium visual atmosphere.

They work well for:

* Hero backgrounds.
* Landing pages.
* Empty states.
* Brand sections.
* Soft product storytelling.
* Background depth behind glass panels.

```css id="r62fbn"
.mesh-bg {
  background:
    radial-gradient(
      at 20% 80%,
      hsl(245 80% 60% / 0.15) 0%,
      transparent 50%
    ),
    radial-gradient(
      at 80% 20%,
      hsl(280 80% 60% / 0.15) 0%,
      transparent 50%
    ),
    radial-gradient(
      at 50% 50%,
      hsl(180 80% 50% / 0.08) 0%,
      transparent 50%
    );
  background-color: var(--color-background);
}
```

## Usage Rules

* Keep opacity subtle.
* Avoid placing low-contrast Arabic text directly on busy gradient areas.
* Use overlays or surfaces for content readability.
* Test gradients in both light and dark modes.
* Avoid excessive saturation in government, enterprise, or financial products.

---

## 3. Lightweight Neumorphism

Modern neumorphism should be subtle, accessible, and used only for tactile UI moments.

It can work for:

* Toggle controls.
* Premium cards.
* Interactive panels.
* Soft dashboard widgets.
* Music, wellness, finance, and lifestyle interfaces.

```css id="a2gp68"
.neumorphic {
  background: var(--color-surface-neumorphic);
  box-shadow:
    6px 6px 12px hsl(220 25% 10% / 0.08),
    -6px -6px 12px hsl(0 0% 100% / 0.8);
  border-radius: var(--radius-xl);
}

.neumorphic:active,
.neumorphic[data-pressed='true'] {
  box-shadow:
    inset 4px 4px 8px hsl(220 25% 10% / 0.06),
    inset -4px -4px 8px hsl(0 0% 100% / 0.7);
}
```

## Accessibility Warning

Neumorphism can reduce contrast. It must not be used as the only indicator for state, selection, or interactivity.

## Usage Rules

* Pair neumorphic surfaces with clear borders or labels.
* Avoid using it for critical forms unless contrast is excellent.
* Avoid excessive soft shadows on dark mode.
* Validate UI component contrast against WCAG requirements.

---

## 4. Aurora Backgrounds

Aurora backgrounds create a soft futuristic mood using animated color fields.

They are best for:

* Hero sections.
* Brand landing pages.
* Premium product introductions.
* Visual identity moments.
* Background atmosphere behind static content.

```css id="xxzjb8"
.aurora {
  background:
    linear-gradient(
      135deg,
      hsl(245 80% 60% / 0.2) 0%,
      hsl(180 80% 50% / 0.15) 33%,
      hsl(320 80% 60% / 0.2) 66%,
      hsl(245 80% 60% / 0.15) 100%
    );
  background-size: 400% 400%;
  animation: aurora-shift 8s ease-in-out infinite;
}

@keyframes aurora-shift {
  0%,
  100% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aurora {
    animation: none;
  }
}
```

## Usage Rules

* Keep motion slow.
* Do not use fast color shifting.
* Always support `prefers-reduced-motion`.
* Avoid placing body text directly on animated gradients.
* Use static fallback for low-performance devices.

---

## 5. Advanced Dark Mode

Advanced dark mode is not simple color inversion.

It should use a complete surface system:

* `background`
* `surface`
* `surface-elevated`
* `surface-glass`
* `surface-sunken`

## Dark Mode Rules

* Use slightly lighter surfaces as elevation increases.
* Use subtle borders instead of strong outlines.
* Use deeper, softer shadows.
* Make accent colors slightly brighter to compensate for the dark background.
* Avoid pure white text.
* Avoid pure black backgrounds.
* Use `hsl(220 10% 95%)` instead of `#fff`.
* Use `hsl(220 20% 6%)` instead of `#000`.

```css id="h6p1mc"
[data-theme='dark'],
.dark {
  --color-background: hsl(220 20% 6%);
  --color-surface: hsl(220 18% 10%);
  --color-surface-elevated: hsl(220 16% 14%);
  --color-surface-glass: hsl(220 18% 10% / 0.72);

  --color-border: hsl(0 0% 100% / 0.08);
  --color-text-primary: hsl(220 10% 95%);
  --color-text-secondary: hsl(220 10% 65%);

  --color-accent: hsl(245 80% 70%);
  --color-accent-glow: hsl(245 80% 70% / 0.28);
}
```

## Usage Rules

* Dark mode must be designed separately, not generated automatically.
* Test Arabic readability in dark mode.
* Avoid low-contrast gray Arabic body text.
* Keep focus states visible.
* Avoid excessive neon colors unless the brand supports them.

---

## 6. Micro-Interactions

Micro-interactions make interfaces feel alive, responsive, and premium.

They should confirm user actions and improve perceived quality.

## Recommended Micro-Interactions

* **Button press:** `scale(0.98)` on active state.
* **Button hover:** subtle lift or color shift.
* **Toggle switch:** spring-like transition.
* **Checkbox:** SVG checkmark draw animation.
* **Card hover:** `translateY(-2px)` with elevated shadow.
* **Tab indicator:** animated underline using CSS transform or shared layout.
* **Notification badge:** subtle pulse or bounce on appearance.
* **Ripple effect:** expanding circle from click position.
* **Input focus:** accent border with soft glow.
* **Toast entrance:** subtle slide and fade.

```css id="xz8l7v"
.interactive-card {
  transition:
    transform var(--duration-component) var(--ease-out),
    box-shadow var(--duration-component) var(--ease-out);
}

.interactive-card:hover {
  transform: translate3d(0, -2px, 0);
  box-shadow: var(--shadow-floating);
}

.interactive-card:active {
  transform: scale(0.99);
}

@media (prefers-reduced-motion: reduce) {
  .interactive-card {
    transition: box-shadow 1ms linear;
  }

  .interactive-card:hover,
  .interactive-card:active {
    transform: none;
  }
}
```

## Usage Rules

* Use micro-interactions to confirm behavior.
* Keep duration short.
* Avoid motion that blocks input or reading.
* Avoid using micro-interactions on every element.
* Respect reduced motion.

---

## 7. Contemporary Geometric Patterns

Arabic and Islamic geometric references can be powerful when used with restraint and strategy.

They should feel modern, minimal, and brand-relevant, not decorative or cliché.

```css id="h54okc"
.geometric-accent {
  background-image:
    linear-gradient(
      60deg,
      var(--color-accent-glow) 25%,
      transparent 25.5%
    ),
    linear-gradient(
      120deg,
      var(--color-accent-glow) 25%,
      transparent 25.5%
    );
  background-size: 20px 35px;
  opacity: 0.03;
}
```

## Usage Rule

Geometric patterns should usually be subtle background accents with opacity no higher than `0.05`.

## Avoid

* Overusing Islamic patterns as generic decoration.
* Applying patterns behind dense text.
* Using cultural motifs without brand relevance.
* Making patterns the main identity unless the strategy supports it.
* Using patterns that feel traditional when the brand direction is modern and minimal.

---

## 8. Gradient Borders

Gradient borders add premium emphasis to cards, CTAs, hero panels, and feature blocks.

```css id="a526h8"
.gradient-border {
  position: relative;
  padding: 1px;
  border-radius: var(--radius-xl);
  background:
    linear-gradient(
      135deg,
      var(--color-accent),
      hsl(280 80% 60%)
    );
}

.gradient-border > .content {
  background: var(--color-surface);
  border-radius: calc(var(--radius-xl) - 1px);
  padding: var(--space-4);
}
```

## Usage Rules

* Use for important cards, not every card.
* Keep the inner surface readable.
* Test in dark and light modes.
* Avoid animated gradient borders unless needed.
* Do not use gradient borders as the only focus state.

---

# Modern Layout Patterns

## 1. Bento Grid

Bento grids create modern, editorial layouts using cards of different sizes.

They work well for:

* Feature sections.
* SaaS dashboards.
* Product benefits.
* Portfolio highlights.
* Service categories.
* Brand storytelling.

```css id="l2tld4"
.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: minmax(200px, auto);
  gap: var(--space-4);
}

.bento-grid .featured {
  grid-column: span 2;
  grid-row: span 2;
}

@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }

  .bento-grid .featured {
    grid-column: auto;
    grid-row: auto;
  }
}
```

## RTL Rules

* Card order must make sense in RTL.
* The most important card often appears at the visual start.
* Avoid using layout order that breaks keyboard navigation.
* Test with real Arabic headings and longer text.

---

## 2. Full-Bleed Sections

Full-bleed sections allow visual moments to extend beyond the content container.

They are useful for:

* Hero backgrounds.
* Brand story sections.
* Wide image or video sections.
* Mesh gradient bands.
* Product showcase areas.

```css id="xqiqcx"
.full-bleed {
  inline-size: 100vw;
  margin-inline: calc(50% - 50vw);
}

html,
body {
  overflow-x: clip;
}
```

## Usage Rules

* Avoid horizontal scroll.
* Keep content aligned inside a readable container.
* Use full-bleed for visual impact, not dense text.
* Test on mobile browsers.

---

## 3. Arabic Hero Section

Arabic hero sections should respect RTL reading flow.

In RTL, the primary text usually appears on the right and the visual appears on the left.

```css id="mdp016"
.hero-arabic {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-8);
  align-items: center;
  min-height: 80vh;
  padding-block: var(--space-16);
}

.hero-text {
  order: 0;
  text-align: start;
}

.hero-visual {
  order: 1;
}

@media (max-width: 768px) {
  .hero-arabic {
    grid-template-columns: 1fr;
    min-height: auto;
    text-align: center;
    padding-block: var(--space-8);
  }

  .hero-text,
  .hero-visual {
    order: initial;
  }
}
```

## Arabic Hero Rules

* Put the strongest Arabic message first.
* Use generous Arabic line height.
* Keep CTA buttons close to the headline and body copy.
* Keep English technical terms readable with `dir="ltr"` where needed.
* Avoid placing important Arabic text over busy images.
* Use motion only if it clarifies hierarchy.

---

# Additional Visual Patterns

## Soft Depth Layers

Use multiple subtle visual layers to create depth:

* Base background.
* Mesh gradient.
* Glass surface.
* Floating accent.
* Content card.
* Soft shadow.

```css id="dky8or"
.depth-layer {
  position: relative;
  isolation: isolate;
}

.depth-layer::before {
  content: '';
  position: absolute;
  inset: -20%;
  z-index: -1;
  background: var(--gradient-mesh);
  opacity: 0.6;
  filter: blur(40px);
}
```

## Premium Focus States

Focus states should feel intentional, not default or forgotten.

```css id="xmd6zr"
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  box-shadow: 0 0 0 6px var(--color-accent-glow);
}
```

## Interactive Gradients

Interactive gradients can respond to pointer movement, but only as progressive enhancement.

Rules:

* Disable on touch devices.
* Respect reduced motion.
* Use CSS variables for pointer position.
* Do not use React state for high-frequency pointer tracking.
* Keep opacity subtle.

---

# Visual Direction Suitability Matrix

| Direction               | Best For                              | Risk                     | Production Notes          |
| ----------------------- | ------------------------------------- | ------------------------ | ------------------------- |
| Advanced glassmorphism  | Premium cards, overlays, navigation   | Performance and contrast | Keep blur small           |
| Mesh gradients          | Hero, brand background, landing pages | Visual noise             | Keep opacity subtle       |
| Lightweight neumorphism | Tactile controls and soft UI          | Low contrast             | Use explicit focus states    |
| Aurora backgrounds      | Futuristic brand moments              | Motion overload          | Respect reduced motion    |
| Advanced dark mode      | SaaS, dashboards, premium brands      | Poor contrast            | Design separately         |
| Micro-interactions      | Buttons, forms, tabs, cards           | Too much motion          | Use tokens                |
| Geometric accents       | Arabic identity and regional brands   | Cultural cliché          | Use lightly               |
| Gradient borders        | Feature cards and CTAs                | Overuse                  | Reserve for emphasis      |
| Bento grid              | Product storytelling and features     | Responsive complexity    | Test content lengths      |
| Full-bleed sections     | High-impact visual moments            | Horizontal overflow      | Use carefully             |
| Arabic hero layout      | Arabic-first landing pages            | Weak hierarchy           | Text first, visual second |

---

# Accessibility Requirements

* [ ] Text contrast meets WCAG 2.2 AA.
* [ ] Normal text contrast is at least `4.5:1`.
* [ ] Large text contrast is at least `3:1`.
* [ ] UI component contrast is at least `3:1`.
* [ ] Decorative gradients do not reduce readability.
* [ ] Glass surfaces maintain readable contrast.
* [ ] Motion respects `prefers-reduced-motion`.
* [ ] Focus states are visible.
* [ ] Arabic typography remains readable at all sizes.
* [ ] No content relies on color alone.
* [ ] Touch targets are at least `44px × 44px`.

---

# Performance Requirements

* [ ] `backdrop-filter` is limited to small surfaces.
* [ ] Large blur layers are avoided.
* [ ] Animations use `transform` and `opacity`.
* [ ] Heavy visual effects are disabled on mobile where needed.
* [ ] Mouse effects are disabled on touch devices.
* [ ] Decorative 3D or WebGL is lazy-loaded.
* [ ] Images are optimized as `AVIF` or `WebP`.
* [ ] Gradients do not cause excessive repainting.
* [ ] No visual effect blocks `FCP` or `LCP`.
* [ ] The design remains smooth on mid-range mobile devices.

---

# RTL Requirements

* [ ] Layout uses logical properties.
* [ ] Hero text appears in the expected RTL position.
* [ ] Navigation follows RTL flow.
* [ ] Directional icons are mirrored.
* [ ] Non-directional icons are not mirrored.
* [ ] Horizontal motion is reversed in RTL.
* [ ] Toasts and drawers appear from the correct side.
* [ ] Mixed Arabic/English content remains readable.
* [ ] Forms support Arabic labels and LTR technical inputs.

---

# Final Visual Design Checklist

Before approving a visual direction, verify:

* [ ] The design feels custom, not template-based.
* [ ] The visual style supports the brand strategy.
* [ ] Arabic typography is readable and polished.
* [ ] RTL behavior is native, not patched.
* [ ] Glass, gradients, and depth improve hierarchy.
* [ ] Decorative effects do not overwhelm content.
* [ ] Motion is purposeful and reduced-motion safe.
* [ ] Dark mode is intentionally designed.
* [ ] Mobile experience remains clean and fast.
* [ ] Accessibility and performance are not sacrificed.
* [ ] Cultural references are intentional, subtle, and strategy-driven.

---

# Final Rule

Visual design should feel rich, modern, and memorable, but never at the cost of clarity.

For Arabic-first interfaces, the best visual direction is the one that balances premium aesthetics with Arabic readability, RTL logic, accessibility, performance, and cultural care.

**Premium visuals. Arabic first. RTL always. Performance and accessibility without compromise.**
