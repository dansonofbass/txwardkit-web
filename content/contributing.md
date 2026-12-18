# Contributing

Keep changes focused, reproducible and aligned with the static inspection boundary.

## Website

The website source is [dansonofbass/txwardkit-web](https://github.com/dansonofbass/txwardkit-web). Use Node 24, run npm ci, then npm run dev. Before submitting, run lint, typecheck, test and build. Documentation lives in content/ and its navigation in lib/docs.ts.

## SDK

The SDK source is [TxWardKit/txwardkit](https://github.com/TxWardKit/txwardkit). Follow its [contribution instructions](https://github.com/TxWardKit/txwardkit/blob/main/CONTRIBUTING.md) for SDK-specific changes and validation. This website does not modify the SDK.

## Reproductions

Use synthetic fixtures without private keys, real funds or wallet information. Explain observed behavior and expected behavior. Keep security reports out of public issues; see [security](/docs/security-model).

## Documentation provenance

Content derives from SDK revision d3368d362180a454d310b938788d2fee9ca1cf54, with original MIT attribution retained. Publication references were updated after verifying npm availability.
