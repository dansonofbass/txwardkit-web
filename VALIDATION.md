# Website validation

Validated locally on Windows with Node.js 24.18.0 and Next.js 16.5.3. These are local results, not hosted deployment or production monitoring results.

## Build and dependencies

- Clean `npm ci` succeeded from the committed lockfile.
- npm reported zero known dependency vulnerabilities after updating Sharp to 0.35.6.
- ESLint, strict TypeScript and Prettier checks passed.
- The normal `npm run build` succeeded and prerendered the homepage, playground, 28 documentation pages and infrastructure routes.
- Seven integration tests passed against the actual published SDK, including the exact website examples, decimal JSON, fee values, policy outcomes, intent mismatch, ERC-20 approval and editor limits.
- SDK source revision: `d3368d362180a454d310b938788d2fee9ca1cf54`. The published npm package's gitHead matches this revision. The SDK repository was not modified.

## Browser coverage

The core browser suite finished with 13 passed checks and 2 intentional clipboard skips. Three additional homepage preview checks passed, one in each engine. Playwright checks cover Chromium, Firefox and WebKit. The suite checks all documentation routes and heading anchors, local search, code tabs, keyboard interaction, mobile navigation, clipboard feedback, real SDK inspection while offline, invalid input, reset and layouts at 320, 375, 768, 1024, 1440 and 1920 pixels. Reduced-motion checks preserve visible content. Clipboard permissions are checked in Chromium; the equivalent permission-dependent tests are intentionally skipped in Firefox and WebKit.

Offline inspection checks confirm that the browser can inspect without connectivity and issues no fetch/XHR requests during inspection. Page assets and ordinary document navigation are separate from inspection. Inputs are not persisted or logged.

Firefox required running the test process outside the restricted local process sandbox. WebKit's native tab-to-links preference varies by host; its skip-link check uses explicit focus followed by keyboard activation. Tests always start a fresh production server to avoid stale build manifests.

Full-page desktop/mobile screenshots are generated under ignored `test-results/`. The homepage screenshots were visually reviewed. No horizontal document overflow was found at the tested widths.

## Lighthouse

Local mobile Lighthouse measurements, with the production build and Chromium:

| Page                      | Performance | Accessibility | Best practices | SEO |
| ------------------------- | ----------: | ------------: | -------------: | --: |
| Homepage                  |          85 |           100 |            100 | 100 |
| Quick-start documentation |          96 |           100 |            100 | 100 |
| Playground                |          87 |           100 |            100 | 100 |

The homepage initially measured 72 performance and 97 accessibility. Server-rendering highlighted examples and deferring offscreen animation setup reduced client work; preserving text opacity fixed animation contrast. The homepage and playground performance scores remain below the aspirational 90 target under simulated mobile throttling. Scores are machine- and run-dependent; no deployed-site score is claimed. Raw JSON reports remain under ignored `quality-results/lighthouse-*.json`.

## Publication and deployment boundary

The requested source destination is `https://github.com/dansonofbass/txwardkit-web`. No Vercel deployment, npm publication, domain purchase or paid service configuration is part of this task. Set `NEXT_PUBLIC_SITE_URL` to the actual deployment origin and rebuild before deployment; no production domain is invented. The website uses the real SDK's experimental, unaudited security boundary and does not claim transaction safety.
