# Installation

Install the published SDK from npm. This website pins version 0.1.0.

## npm

```sh
npm install txwardkit@0.1.0
```

## Runtime support

The SDK targets Node.js 22.14+ and 24. It exports ESM, CommonJS and corresponding TypeScript declarations. Browser applications need a bundler; no filesystem or blockchain provider is required by the inspection library.

## Import

```typescript
import { inspectEthereum, inspectBitcoin } from 'txwardkit';
import type { Report, Policy, Intent } from 'txwardkit';
```

## Reproducibility

Commit your package lockfile and use npm ci in continuous integration. The published package points to SDK revision d3368d362180a454d310b938788d2fee9ca1cf54.

The SDK's older README and changelog still describe prepublication status. npm availability was verified for this website; those historical notes do not change the package's experimental status.
