# Validation

A real Chrome run loaded the synthetic `font-drift-fixture.html` three times. All baseline screenshots were byte-identical and the measured title was 46 px high. Changing the size from 24 px to 25 px kept the requested CSS font family identical but changed the image and raised the title height to 47.25 px. Restoring the base URL restored the original screenshot. This is a controlled CSS-size change, not a reproduction of a specific Linux CI bug.

Reddit motivation: [Different font height locally vs CI](https://www.reddit.com/r/Playwright/comments/1hwl4cu). Use the [Playwright screenshot documentation](https://playwright.dev/docs/test-snapshots) for baseline generation and review. Do not treat one verified Chromium fixture as proof that another repository's CI is fixed.

## Native PNG validation

`node check-png.mjs` passed with Playwright 1.66.0 and Chrome 158.0.8127.109 on Windows, in an isolated headless browser with fresh context. Three native PNG captures matched byte for byte; changing 24 px to 25 px produced a different PNG (46 → 47.25 px), and restoring the fixture restored the exact PNG. The script checks the PNG signature, not a JPEG re-export. This verifies the synthetic fixture only, not cross-platform or production CI behavior.

To reproduce with installed Chrome and Node: `npm install --no-save playwright@1.66.0`, then `node check-png.mjs` from this folder. The script creates no external baseline or deployment. Use lossless PNG baselines for real Playwright visual tests.
