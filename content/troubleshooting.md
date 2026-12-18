# Troubleshooting

Start with the typed error or required unknown finding.

## Why is a Bitcoin fee unknown?

At least one input value is missing. Supply matching prevouts or authenticated PSBT metadata for every input. For fee rate, provide final serialized size rather than relying on an unsigned estimate.

## Why is total spend unknown on Ethereum?

L1 context may be missing. Chain ID 1 establishes mainnet context. Assert feeContext: 'ethereum-l1' only for a chain you know uses that model; never assert it for an L2.

## Why was monetary JSON rejected?

Use canonical unsigned decimal strings, without signs, fractions, exponents or leading zeros. Pass JSON through parseJsonInput. Chain ID and nonce remain safe integer numbers.

## Why was a copied report rejected?

Report-consuming APIs require a full live result from the same loaded SDK entry. Keep the original result or reinspect the original input. Object spreads and JSON round trips lose runtime identity.

## Why is a valid payload not assessed?

No applicable checks were configured. Add meaningful policy or intent. A structurally valid transaction alone is not a policy assessment.

## Reporting an issue

Share a minimal synthetic reproduction, SDK version, error code and expected result. Do not share private transactions, keys or seed phrases.
