# Performance Audit — Visual Identity System

Use this checklist to validate that the visual identity implementation is performant, accessible, responsive, and production-ready across modern web applications.

---

## Core Web Vitals

* [ ] Largest Contentful Paint `LCP` is ≤ `2.5s`.
* [ ] Interaction to Next Paint `INP` is ≤ `200ms`.
* [ ] Cumulative Layout Shift `CLS` is ≤ `0.1`.
* [ ] Lighthouse Performance score is ≥ `90`.
* [ ] Performance is tested on both mobile and desktop profiles.
* [ ] Metrics are validated using real-device or throttled network testing, not only local development.

---

## Fonts

* [ ] `font-display: swap` is applied to all web fonts.
* [ ] Total font payload is ≤ `200KB`.
* [ ] Font subsetting is applied to remove unused glyphs.
* [ ] The primary brand font is preloaded.
* [ ] `unicode-range` is defined for Arabic, Latin, and symbol subsets where applicable.
* [ ] Fallback font stacks are visually compatible with the primary fonts.
* [ ] Font loading does not cause visible layout shift.
* [ ] Variable fonts are preferred when they reduce the number of font files.
* [ ] Unused font weights and styles are not shipped.

---

## Images

* [ ] Images are served in modern formats such as `WebP` or `AVIF`.
* [ ] Responsive image sizes are defined for all major breakpoints.
* [ ] Images below the fold use lazy loading.
* [ ] Above-the-fold hero or brand visuals use priority loading where appropriate.
* [ ] Width and height are explicitly defined to prevent layout shift.
* [ ] Arabic `alt` text is provided when the interface language is Arabic.
* [ ] Decorative images use empty `alt=""`.
* [ ] Large visual identity assets are compressed without visible quality loss.
* [ ] SVG logos are optimized and stripped of unnecessary metadata.

---

## Animations and Motion

* [ ] Animations only use GPU-friendly properties: `transform` and `opacity`.
* [ ] No more than `5` animations run simultaneously in the same viewport.
* [ ] `backdrop-filter` is used only on small, controlled areas.
* [ ] Scroll-based effects use `IntersectionObserver`, not continuous scroll listeners.
* [ ] Animation frame rate remains ≥ `55fps` on mid-range mobile devices.
* [ ] Motion respects `prefers-reduced-motion`.
* [ ] Critical content is never hidden behind animation delays.
* [ ] Hover and mouse-follow effects are disabled or simplified on touch devices.
* [ ] Heavy animation libraries are loaded only when needed.

---

## Bundle Size

* [ ] Initial JavaScript payload is ≤ `100KB` gzipped.
* [ ] Critical CSS is ≤ `30KB` gzipped.
* [ ] No large third-party libraries are included without clear justification.
* [ ] Tree-shaking is enabled and verified.
* [ ] Code splitting is implemented for non-critical visual sections.
* [ ] Route-level lazy loading is applied where appropriate.
* [ ] Icon libraries are imported selectively, not as full packages.
* [ ] Animation, 3D, charting, and editor libraries are dynamically imported.
* [ ] Bundle analysis is reviewed before production release.

---

## 3D, WebGL, and Immersive Elements

* [ ] 3D or WebGL experiences are lazy-loaded.
* [ ] A lightweight fallback is available for low-end devices.
* [ ] WebGL does not block First Contentful Paint `FCP`.
* [ ] Device Pixel Ratio `DPR` is capped at `1.5` for performance-sensitive scenes.
* [ ] 3D assets are compressed and optimized.
* [ ] Textures are resized to the smallest acceptable resolution.
* [ ] The scene pauses when it is off-screen.
* [ ] Battery-heavy effects are disabled on low-power or mobile contexts.
* [ ] The page remains usable if WebGL is unsupported.

---

## Network and Delivery

* [ ] Assets are served through a CDN with Points of Presence `PoPs` in the MENA region.
* [ ] Brotli or Gzip compression is enabled.
* [ ] Correct cache headers are configured for static assets.
* [ ] Long-term immutable caching is used for versioned assets.
* [ ] HTML responses use short or controlled caching.
* [ ] Critical assets are prioritized correctly.
* [ ] Non-critical scripts are deferred or loaded asynchronously.
* [ ] The experience is tested on slow `4G`.
* [ ] The experience remains usable under high latency conditions.

---

## Visual Identity Performance Budget

| Asset Type               | Recommended Budget |
| ------------------------ | -----------------: |
| Initial JavaScript       |  ≤ `100KB` gzipped |
| Critical CSS             |   ≤ `30KB` gzipped |
| Total Fonts              |          ≤ `200KB` |
| Hero Image               |          ≤ `250KB` |
| Logo SVG                 |           ≤ `20KB` |
| Initial 3D/WebGL Payload |   Lazy-loaded only |
| Lighthouse Performance   |             ≥ `90` |
| LCP                      |           ≤ `2.5s` |
| INP                      |          ≤ `200ms` |
| CLS                      |            ≤ `0.1` |

---

## Final Release Gate

The visual identity implementation is production-ready only when:

* [ ] Core Web Vitals pass on mobile.
* [ ] Lighthouse Performance score is ≥ `90`.
* [ ] No visual identity asset causes layout shift.
* [ ] Fonts, images, animations, and 3D assets stay within budget.
* [ ] Reduced-motion users receive an accessible experience.
* [ ] The design remains fast on slow `4G`.
* [ ] The page is tested on Chrome, Safari, Firefox, iOS, and Android.
