---

name: arabic-brand-identity
description: Use this skill to create, review, or improve Arabic-first brand identities, Arabic logos, bilingual typography systems, RTL web and mobile UI, design tokens, brand guidelines, and developer handoff for Arabic, Saudi, GCC, and MENA markets.
version: 1.0.0
risk: safe
source: local
date_added: '2026-06-18'
author: abdullahzaher
tags:
    - brand-identity
    - arabic
    - rtl
    - logo
    - typography
    - design-system
    - saudi
    - gcc
    - mena
    - accessibility
    - performance

---

# Arabic Brand Identity — Core Skill

## Purpose

This skill helps the agent create, review, or improve Arabic-first brand identities.

It covers brand strategy, Arabic logo direction, bilingual Arabic/Latin typography systems, RTL web and mobile UI, color systems, design tokens, brand guidelines, licensing notes, accessibility requirements, performance targets, and developer handoff.

Arabic must not be treated as a translated afterthought. It is the foundation for visual, linguistic, cultural, and product-experience decisions.

---

# When to Use This Skill

Use this skill when the user asks for:

* Arabic-first brand identity.
* Arabic logo design direction.
* Bilingual Arabic/English logo systems.
* Arabic typography selection.
* Arabic/Latin font pairing.
* RTL web UI direction.
* RTL mobile UI direction.
* Brand guidelines.
* Design tokens.
* Saudi, GCC, or MENA market identity review.
* Arabic readability improvement.
* Brand system audit.
* Developer-ready brand handoff.
* Visual identity for an Arabic web product.

---

# When Not to Use This Skill

Do not use this skill for:

* Latin-only projects with no Arabic, RTL, Saudi, GCC, or MENA requirement.
* Backend-only implementation tasks unrelated to identity or interface design.
* Final legal claims about font licensing without official source verification and human review.
* Final commercial logo approval without human design review.
* Creating a final Arabic logo by using an existing font exactly as-is without letterform customization and readability testing.
* Uploading, distributing, or sharing proprietary font files.

---

# Required User Inputs

Ask for or extract the following information:

* Preferred Arabic logo style (e.g., Fluid Calligraphy, Geometric Kufi, Modern Wordmark).
* Arabic brand name.
* English brand name.
* Industry or sector.
* Geographic market.
* Target audience.
* Positioning.
* Competitors.
* Brand personality.
* Required channels.
* Cultural or legal constraints.
* Font licensing budget.
* Preferred visual references.
* Rejected visual references.
* Required deliverables.
* Technical context, if the brand will be used in web or mobile products.

---

# How to Proceed When Information Is Missing

Do not stop if non-critical information is missing.

Instead:

1. Create a section titled **Declared Assumptions**.
2. Continue with the best available direction.
3. Clearly mark unresolved risks.

If critical information is missing, such as the meaning of the name, target market, or commercial font licensing requirement, mark it as:

```text
Requires human verification before approval.
```

Critical items that require human review include:

* Cultural meaning.
* Dialect sensitivity.
* Religious or national symbolism.
* Commercial font licensing.
* Image licensing.
* Government or regulatory claims.
* Trademark availability.
* Final logo approval.

---

# Brand Strategy Framework

Begin with strategy before creating any visual direction.

The identity process must include:

* Positioning.
* Audience segmentation.
* Market context.
* Competitive differentiation.
* Personality sliders.
* Voice and tone.
* Arabic and English naming considerations.
* Cultural suitability for Saudi, GCC, and MENA markets.
* Visual differentiation.
* Avoidance of generic Arabesque clichés.

Always present at least **three visual directions** before recommending the final direction.

When needed, read:

```text
references/brand-strategy.md
```

---

# Arabic Logo Design Rules

**CRITICAL:** Before executing or designing the logo, you MUST ask the user to select a preferred logo style (e.g., Fluid Calligraphy, Geometric Kufi, Modern Wordmark, Calligraphic Monogram, Classic Naskh/Thuluth). Do not proceed with the logo creation until they confirm.

A final Arabic logo must not use a ready-made font exactly as-is.

Avoid generic and overused Arabic branding clichés unless the strategy clearly justifies them.

Avoid default use of:

* Palm trees.
* Falcons.
* Crescents.
* Tents.
* Swords.
* Generic Islamic patterns.
* Random geometric motifs.
* Decorative calligraphy with no strategic reason.
* Overused luxury gold-on-black styling.
* Generic Arabic ornamentation.

## Required Arabic Logo Work

The logo direction must include:

* Custom Arabic wordmark direction.
* Letterform customization.
* Optical correction.
* Dot placement review.
* Baseline harmony.
* Stroke balance.
* Small-size readability test.
* Arabic-only lockup.
* English-only lockup.
* Bilingual Arabic/English lockup.
* Horizontal version.
* Stacked version.
* One-color version.
* Favicon or app icon direction.
* Clear misuse rules.

Read when needed:

```text
references/logo-rules.md
checklists/logo-qa.md
```

---

# Arabic Typography Selection Method

Do not choose Arabic fonts based on taste alone.

Always follow this method:

```text
Brand personality
→ 3 Arabic font candidates
→ Arabic UI stress test
→ Weighted scoring rubric
→ License check
→ Final typography system
```

Compare at least **three Arabic font candidates** before selecting the final typography system.

Separate typography decisions into:

* Logo typography.
* UI typography.
* Display typography.
* Body typography.
* Numeric typography.
* Arabic/Latin pairing.
* Fallback font stack.
* Font loading strategy.
* Licensing status.

Read when needed:

```text
references/arabic-typography.md
checklists/typography-qa.md
```

---

# Font Scoring Rubric

Use the following weighted rubric:

| Criterion            | Weight |
| -------------------- | -----: |
| Arabic readability   |    30% |
| Brand fit            |    25% |
| UI performance       |    20% |
| Arabic/Latin harmony |    10% |
| Available weights    |     5% |
| Licensing safety     |     5% |
| Numeric clarity      |     5% |

## Example Font Evaluation Table

| Font                 | Arabic Readability | Brand Fit | UI Performance | Arabic/Latin Harmony | Weights | License Safety | Numeric Clarity | Final Score |
| -------------------- | -----------------: | --------: | -------------: | -------------------: | ------: | -------------: | --------------: | ----------: |
| IBM Plex Sans Arabic |                  9 |         9 |              9 |                    9 |       8 |              8 |               9 |         8.9 |
| Noto Sans Arabic     |                  9 |         7 |              8 |                    8 |       8 |              8 |               9 |         8.2 |
| Tajawal              |                  8 |         7 |              8 |                    8 |       8 |              8 |               8 |         7.8 |

Scores must be justified. Do not present the score table without explaining the decision.

---

# Arabic Font Stress Test

Test every candidate Arabic font at:

* `12px`
* `14px`
* `16px`
* `20px`
* `32px`
* `48px`

Use these phrases:

```text
تسجيل الدخول
إنشاء حساب جديد
احجز الآن
أضف عقارك
SAR 299 / ليلة
الرياض، جدة، مكة
لوحة التحكم
الإعدادات
تم تأكيد الحجز
لا توجد نتائج مطابقة
```

Review:

* Dot clarity.
* Letter spacing.
* Number clarity.
* Weight balance.
* Line height.
* Button readability.
* Card readability.
* Long Arabic text readability.
* Mixed Arabic and English behavior.
* Arabic punctuation behavior.
* Font rendering on mobile.

---

# Arabic/Latin Pairing Rules

Choose a Latin font that harmonizes with the Arabic font.

Compare:

* x-height.
* Stroke weight.
* Letter width.
* Personality.
* Numeric style.
* UI readability.
* Brand tone.
* Font loading cost.

Do not force a popular Latin font if it weakens the Arabic identity.

Document numeral decisions clearly:

* Arabic-Indic numerals.
* Western numerals.
* Context-based numeral strategy.

Common recommendation:

* Use Western numerals for phone numbers, prices, dashboards, code, URLs, emails, and technical values.
* Use the product’s locale strategy for dates, editorial content, and formal Arabic documents.

---

# RTL Web UI Rules

True RTL design redesigns layout logic. It does not only add `direction: rtl`.

Review and define:

* Navigation.
* Forms.
* Buttons.
* Dashboards.
* Cards.
* Empty states.
* Error states.
* Mixed Arabic/English content.
* SAR formatting.
* Date formatting.
* Directional icons.
* Spacing.
* Line height.
* Accessibility.
* WCAG contrast.
* Responsive behavior.
* Motion direction.
* Drawer and sidebar direction.
* Toast placement.
* Breadcrumb behavior.
* Table alignment and numeric columns.

Read when needed:

```text
references/rtl-ui.md
checklists/rtl-ui-qa.md
```

---

# RTL Mobile UI Rules

Design mobile experiences around Arabic reading direction and touch behavior.

Required considerations:

* Navigation should respect RTL expectations.
* Back and forward icons must be directionally correct.
* Bottom tabs must remain understandable.
* Input fields must support bidirectional content.
* Touch targets must be at least `44px × 44px`.
* Spacing between touch targets should be at least `8px`.
* Arabic error messages should be short and actionable.
* Onboarding must not feel like a translated LTR screen.
* Key actions must be reachable with one hand where appropriate.
* Mobile Arabic typography must remain readable at small sizes.

---

# Color System Rules

Build a complete color system, not a loose palette.

The system must include:

* Primary palette.
* Secondary palette.
* Neutral palette.
* Semantic colors.
* Light mode.
* Dark mode.
* Brand usage rules.
* UI usage rules.
* Status color rules.
* Contrast requirements.
* Cultural sensitivity notes.
* Gradient usage rules.
* Data visualization color guidance when relevant.

Separate brand colors from semantic status colors.

Avoid:

* Over-saturated palettes that harm readability.
* Generic luxury palettes without strategy.
* Color choices that rely on shallow cultural assumptions.
* Low-contrast gold on white or neon on dark backgrounds.
* Using color alone to communicate status.

Read when needed:

```text
references/color-system.md
```

---

# Design Tokens Requirements

Provide developer-ready design tokens for:

* Colors.
* Typography.
* Spacing.
* Radius.
* Shadows.
* Motion.
* Breakpoints.
* Direction-aware spacing.
* Semantic states.
* Component states.
* RTL-specific layout rules.
* Light and dark mode.
* Focus states.
* Error states.
* Loading states.

Use when needed:

```text
templates/design-tokens.json
references/design-tokens.md
```

Token architecture should follow:

```text
Global tokens
→ Semantic tokens
→ Component tokens
```

---

# Brand Guidelines Output Structure

Brand guidelines must include:

1. Brand essence.
2. Positioning.
3. Audience.
4. Logo system.
5. Arabic wordmark rules.
6. English/Latin lockup rules.
7. Color system.
8. Typography system.
9. Layout grids.
10. Iconography.
11. Imagery.
12. Voice and tone.
13. RTL interface direction.
14. Mobile UI direction.
15. Design tokens.
16. Motion tokens.
17. 3D guidance, when relevant.
18. Correct usage.
19. Incorrect usage.
20. Accessibility requirements.
21. Performance targets.
22. Licensing notes.
23. Developer handoff.
24. QA checklist.

Use when needed:

```text
templates/brand-guidelines.md
```

---

# Quality Control Checklist

Before final delivery, review:

```text
checklists/identity-qa.md
checklists/typography-qa.md
checklists/rtl-ui-qa.md
checklists/logo-qa.md
checklists/accessibility-qa.md
checklists/handoff-qa.md
```

Any failure in the following areas must be marked as a clear risk:

* Arabic readability.
* True RTL behavior.
* Font licensing.
* Image licensing.
* WCAG contrast.
* Logo small-size readability.
* Cultural appropriateness.
* Government or regulatory claims.
* Developer handoff completeness.

---

# Licensing Checklist

Do not assume a font is free.

Always verify:

* Official font source.
* Foundry or distributor.
* License type.
* Commercial use rights.
* Web embedding rights.
* App embedding rights.
* Logo usage rights.
* Redistribution restrictions.
* Number of domains or seats.
* Whether modification is allowed.

Google Fonts still require license review for the specific font.

Commercial fonts such as DIN Next Arabic, Frutiger Arabic, GE SS, and similar families require appropriate licensing.

Never include proprietary font files in deliverables.

Read when needed:

```text
references/licensing.md
```

---

# Advanced Visual Directions

When designing an Arabic web brand identity, include the following visual considerations as appropriate.

## Motion Tokens

Define motion tokens in the brand system:

* `instant`: `100ms`
* `micro`: `150ms`
* `component`: `220ms`
* `page`: `340ms`
* `hero`: `700ms`

Define easing rules:

* `ease-out` for entrance.
* `ease-in` for exit.
* `ease-in-out` for reversible transitions.
* `spring` for playful tactile interactions.

Define RTL motion rules:

* Horizontal motion must mirror in RTL.
* Elements enter from the right in RTL.
* Elements exit toward the left in RTL.

For detailed motion work, use:

```text
arabic-motion-system
```

---

## 3D and Immersive Elements

If the project needs 3D, define:

* Type of 3D element.
* Strategic purpose.
* Geometry budget.
* Texture budget.
* WebGL fallback.
* CSS-only fallback.
* Static image fallback.
* Accessibility notes.
* Mobile behavior.

Possible 3D directions:

* Lightweight geometric forms.
* Product visualization.
* Contemporary Islamic geometry.
* Floating brand objects.
* Subtle atmospheric backgrounds.

For detailed 3D work, use:

```text
arabic-3d-web
```

---

## Mouse Interaction Effects

Define whether the brand should use premium mouse interactions such as:

* Cursor glow.
* Magnetic buttons.
* Hover tilt.
* Mouse blur.
* Image reveal.
* Interactive gradients.

Rules:

* Disable on touch devices.
* Respect `prefers-reduced-motion`.
* Keep opacity subtle.
* Do not block clicks.
* Do not place effects above modals or critical UI.
* Avoid effects that reduce Arabic readability.

For detailed web interaction work, use:

```text
arabic-web-designer
```

---

## Integrated Design System

For web products, establish a complete design system that includes:

* Token architecture.
* RTL-first component library.
* Component states.
* Multi-theme support.
* Accessibility rules.
* Motion rules.
* Developer handoff.

For detailed design system work, use:

```text
arabic-design-system
```

---

## Advanced Arabic Typography

Explore:

* Variable Arabic fonts.
* Fluid typography using `clamp()`.
* Arabic line-height tuning.
* Arabic/Latin pairing.
* Font loading performance.
* Fallback metrics.
* UI stress testing.

For detailed Arabic typography work, use:

```text
arabic-typography
```

---

## Performance and Accessibility

Every design should target:

* `LCP < 2.5s`
* `INP < 200ms`
* `CLS < 0.1`
* WCAG 2.2 AA

For detailed work, use:

```text
arabic-web-performance
arabic-accessibility
```

---

# Skill Suite

This skill is the **core skill** in the Arabic Brand Identity skill suite.

| Skill                      | Use Case                                        |
| -------------------------- | ----------------------------------------------- |
| `arabic-web-designer`      | Complete high-end Arabic web design             |
| `arabic-motion-system`     | Motion system and animation rules               |
| `arabic-3d-web`            | Lightweight 3D and WebGL experiences            |
| `arabic-design-system`     | Token architecture and component library        |
| `arabic-typography`        | Advanced Arabic typography and font systems     |
| `arabic-web-performance`   | Arabic-first web performance                    |
| `arabic-accessibility`     | WCAG 2.2 AA accessibility for Arabic interfaces |

---

# Final Delivery Format

The final output must include:

1. Brand strategy summary.
2. Audience and positioning.
3. Declared assumptions.
4. Three visual directions.
5. Recommended final direction.
6. Logo concept.
7. Arabic wordmark rules.
8. English/Latin lockup rules.
9. Color system.
10. Typography system.
11. Font scoring table.
12. RTL UI direction.
13. Web hero direction.
14. Mobile onboarding direction.
15. UI component direction.
16. Iconography style.
17. Imagery style.
18. Voice and tone.
19. Design tokens.
20. Motion tokens.
21. 3D guidelines, when relevant.
22. Do and don’t rules.
23. Accessibility notes.
24. Performance targets.
25. Licensing notes.
26. Developer handoff.
27. QA checklist.
28. Human review requirements.

Use when needed:

```text
templates/final-delivery.md
```

---

# Human Review Requirements

Request human review for:

* Cultural meaning.
* Dialect sensitivity.
* Sensitive symbols.
* Religious references.
* National references.
* Government-related claims.
* Font licensing.
* Image licensing.
* Commercial usage rights.
* Trademark risk.
* Legal claims.
* Final logo approval.

Do not:

* Execute system-level commands.
* Download or share proprietary fonts.
* Modify user files unless explicitly requested.
* Claim final legal approval.
* Claim font licensing is cleared without official verification.
* Present a logo as final without human design review.

---

# Final Rule

Arabic brand identity is not a translated Latin brand.

It must be designed from Arabic language, RTL behavior, cultural context, typography, readability, accessibility, performance, and market expectations.

Be strategic first, visual second, and production-ready always.

**Arabic first. RTL always. Culture with care. Execution with discipline.**
