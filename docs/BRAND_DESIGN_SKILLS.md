# Vetted Arabic-first design skills for Codex and Claude

Source: `eslamtiger/tact-ai-skills`, approved snapshot in [PR #8](https://github.com/eslamtiger/tact-ai-skills/pull/8), NVIDIA SkillSpector v2.13.7 SAFE, 100% file-coverage for each of the four approved adapted packages, followed by delegated AI source review (not human sign-off). These skill copies are **proposed only on this project PR branch** until owner reviews/merges.

## Installed on this project review branch

- `.agents/skills/arabic-brand-identity`
- `.agents/skills/arabic-rtl-director`
- `.agents/skills/logo-design-kaankiziltug`
- `.agents/skills/logo-design-rampstackco`
- Matching folders inside `.claude/skills/` for Claude Code.

Every directory contains a `SKILL.md` and its vetted support files. Git blob SHA checks were performed for all **120** copied files across both runtime paths: all matched the central approved copies byte-for-byte.

## Restrictions

- `logo-design-kaankiziltug` is **not** the full upstream tool-rich edition; its Python scripts and ~1,400 SVG references were removed, and its instruction file explicitly describes this limitation.
- `arabic-rtl-director` excludes upstream decorative SVG assets; upstream `package.json` identifies MIT while no stand-alone LICENSE file is provided. Check upstream redistribution rights before making a public release.
- No skill can execute scripts, touch secrets, auto-deploy, or use the network without explicit tool permissions and user authorization.
- GitHub installation on a review branch is not ChatGPT plugin installation. To load in Codex or Claude Code, first check out this branch or a reviewed merge and verify the runtime sees the skills.
- No direct modification of production pages, CSS, database or environment variables.

## Usage for branding

For Arabic-first brand identity tasks, tell the coding agent to load all four SKILL.md files from the compatible path. Use their discovery/brief, Arabic glyph fidelity, distinctive concept, black-and-white, 16/32/64-pixel, reversal and optical-correction workflows. A generative image alone is **not** a sufficient proof of completing the Skills-based design workflow.

No merge or deployment performed.
