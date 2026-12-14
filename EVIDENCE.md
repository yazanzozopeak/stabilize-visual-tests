# Validation

A real Chrome run loaded the synthetic `font-drift-fixture.html` three times. All baseline screenshots were byte-identical and the measured title was 46 px high. Changing the size from 24 px to 25 px kept the requested CSS font family identical but changed the image and raised the title height to 47.25 px. Restoring the base URL restored the original screenshot. This is a controlled CSS-size change, not a reproduction of a specific Linux CI bug.

Reddit motivation: [Different font height locally vs CI](https://www.reddit.com/r/Playwright/comments/1hwl4cu). Use the [Playwright screenshot documentation](https://playwright.dev/docs/test-snapshots) for baseline generation and review. Do not treat one verified Chromium fixture as proof that another repository's CI is fixed.

## Baseline format

The JPEG captures above are an environment smoke check only. They are not reference images, a pixel-level tolerance decision, or verified Playwright PNG results. Use Playwright's lossless PNG baselines for the actual test. Re-run the same unchanged/changed/restored sequence with native PNG capture before interpreting small glyph or antialiasing differences. Do not convert the JPEGs to PNG to generate a baseline; that cannot recover lost pixel information.
