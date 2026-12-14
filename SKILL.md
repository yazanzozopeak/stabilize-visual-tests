---
name: stabilize-visual-tests
description: Diagnose flaky or drifting Playwright screenshots between runs or CI, including late fonts, clipped full-page captures, motion, viewport or DPR differences, and RTL text. Use when a visual baseline is unreliable; not for general redesign or blanket baseline updates.
---

# Stabilize visual tests

Start with one failing visual spec. Capture the observed diff and record the browser build, OS/container, viewport, device scale factor, locale, font status and relevant test data. Do not update snapshots before determining whether an intentional change, fixture drift, or regression caused the difference.

1. **Prove the rendered state.** Assert that the specific region and its key data are visible, then wait for its non-optional fonts and images to finish. Test fixtures may return known benign app data instead of waiting on a live service. If the user is checking actual live content, do not silently substitute fixtures. A timeout is not proof that the page is ready.
2. **Separate environment drift from actual UI changes.** Repeat the failing comparison three times in the same pinned baseline environment. If it still differs, capture a component screenshot and a full-page screenshot. If only the full-page capture drifts, inspect scrollbar, lazy content and sticky layout instead of changing the tolerance. For a font or text mismatch, compare the font files and versions, loaded font faces, and the text region’s measured height in the same OS/browser baseline image. A matching computed `font-family` is not proof of identical rendering. On Chromium, the Rendered Fonts section of DevTools can distinguish actual glyph fallback from a matching CSS font list. Wait for the required face and prefer checked-in, licensed test font fixtures where appropriate; do not mock the assets in a live acceptance test. If the product actually targets multiple OSs, use separate baselines for those OSs rather than accepting cross-OS diffs. Test the target locale; an RTL case must genuinely use RTL.
3. **Make the smallest fixture or assertion change.** For intentional animation, freeze a known state, then preserve a separate interaction assertion for the real behavior. Use animation disabling only when animation isn't what the screenshot is meant to verify. Mask unrelated dynamic content only, never the region being checked. Prefer the repo's existing snapshot method; don't hide genuine regressions by expanding global thresholds.
4. **Apply a two-way gate.** Run the unchanged-state comparison three times; then verify a deliberate and reversible change to the component fails it. Restore the deliberate change and run the final spec. If no real browser or baseline environment is available, report what was not tested and do not treat a DOM fixture as equivalent.

Return the root cause or the strongest verified discriminator, evidence, exact verification command, and whether snapshots were updated. Never imply that three clean local runs prove CI is fixed.

Examples: “The checkout summary shifts by a pixel only in CI” activates this skill; “design a prettier checkout” does not. “The Arabic headline renders as missing glyphs in the baseline” activates it; “translate the heading” does not.

References: [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots), [intermittent missing content report](https://github.com/microsoft/playwright/issues/28204), [local/CI dimension drift report](https://github.com/microsoft/playwright/issues/20366). See also [a firsthand report of CI font height drift](https://www.reddit.com/r/Playwright/comments/1hwl4cu). These reports are examples, not diagnoses of a new failure.
