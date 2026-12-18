# TxWardKit website

Official website, documentation and local transaction playground for [TxWardKit](https://github.com/TxWardKit/txwardkit). Next.js App Router, React, strict TypeScript, Tailwind CSS, GSAP/ScrollTrigger and Markdown. No database or backend service is required.

## Development

Use Node.js 24 LTS and npm. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production:

```sh
npm run build
npm start
```

## Structure

- `app/`: landing page, static documentation routes, playground, metadata, sitemap and robots.
- `components/`: layout, responsive navigation, SVG diagrams, code rendering and playground UI.
- `content/`: 28 Markdown guides, rendered with GFM and syntax highlighting. Raw HTML is not enabled.
- `lib/docs.ts`: ordered sidebar, search and previous/next navigation.
- `lib/playground.ts`: isolated SDK integration and synthetic samples.
- `public/`: transparent SVG branding, icons, social artwork and font licenses.
- `tests/`: website fixture integration and Playwright browser checks.

## SDK dependency and content

The website uses the exact published `txwardkit@0.1.0`, with registry integrity pinned by `package-lock.json`. Its npm `gitHead` matches source revision `d3368d362180a454d310b938788d2fee9ca1cf54`. No SDK source is modified or vendored. Change the package version and `lib/site.ts` together when upgrading.

Documentation derives from that revision's README, public exports, strict schemas, protocol guides, policy and intent guides, CLI reference, types and security model. Upstream prepublication wording is identified as historical where retained. The package's experimental and independently unaudited status remains explicit.

Edit Markdown directly and keep `lib/docs.ts` in reading order. Headings generate anchors and a table of contents. Local search indexes the full documentation text. To review a future sync, clone the desired SDK revision into ignored `.sdk-source`, update `scripts/create-docs.mjs`, run it and review every diff. Do not publish raw engineering reports. Run `npm run format` after regenerating.

## Playground boundary

The actual SDK runs in a client component. It performs no signing, broadcasting, wallet connection or RPC. Input is neither uploaded nor stored, logged or persisted. Each editor is limited to 100,000 characters. Monetary JSON fields are converted through the SDK's `parseJsonInput`; policies and intent use the real strict SDK validators. Bitcoin accepts a request envelope (including explicit network, raw/PSBT format and optional prevouts); Ethereum accepts structured JSON or a quoted serialized transaction. Live reports stay in the same loaded SDK instance. Exported JSON is a review record, not an authorization token.

Samples are synthetic. The Bitcoin OP_TRUE fixture demonstrates parser/fee behavior and is not a wallet transaction template. Caller values are not externally verified. The SDK's defaults and known limitations still apply. For hostile service workloads, use upstream limits and worker/process isolation as described by the SDK.

## Verification

```sh
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
```

Set `PLAYWRIGHT_BROWSERS_PATH` to an absolute workspace cache path if necessary. The Chromium project uses the full Chromium executable. Browser tests exercise all 28 docs routes, internal destinations, heading anchors, offline SDK inspection, passed/blocked/unknown outcomes, invalid input, reset, search, copy controls, keyboard navigation, mobile menus, reduced motion and overflow at 320/375/768/1024/1440/1920 pixels. Screenshots are generated under ignored `test-results/`.

## Branding and licenses

The brand symbol was reconstructed as SVG from the user-supplied TxWardKit logo/favicon references. The website wordmark is transparent; favicon and Apple touch icon use a black background. `scripts/assets.mjs` reproducibly generates PNG/ICO and the Ubuntu social image from local assets. Protocol indicators use Unicode characters. Ubuntu and Ubuntu Mono are bundled locally through Fontsource under the Ubuntu Font Licence; copies are in `public/licenses/`. See `THIRD_PARTY_NOTICES.md` and `LICENSE` for attribution.

## Future Vercel deployment

Import this repository as a Next.js project, use Node 24 and the default `npm run build` build command. No secrets, database or service accounts are required. Before a deployment, set `NEXT_PUBLIC_SITE_URL` to its real HTTPS origin and rebuild. This enables canonical links and populated sitemap URLs. Without it, no fictional canonical domain is emitted; Next.js resolves relative social metadata against its development fallback. Preview deployments can set their own origin. Choose a Vercel plan appropriate for the organization's ownership and usage; this project assumes no paid services and bypasses no plan restrictions.

This task publishes source only. Deployment, domain purchases and npm publication are separate actions.
