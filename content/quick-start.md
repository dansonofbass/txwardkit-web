# Quick start

Inspect a synthetic native Ethereum transfer and apply two checks.

## Inspect

```typescript
import {
  inspectEthereum,
  applicationDecision,
  serializeReport,
} from 'txwardkit';

const report = inspectEthereum({
  transaction: {
    chainId: 1,
    to: '0x1111111111111111111111111111111111111111',
    value: 1_000_000_000_000_000_000n,
    gas: 21_000n,
    maxFeePerGas: 30_000_000_000n,
  },
  policy: { allowedChainIds: [1], maxFeeRatioBps: 200 },
});

console.log(applicationDecision(report)); // accept
console.log(serializeReport(report));
```

## Interpret the result

The maximum execution-gas cost is 630,000,000,000,000 wei. It is below 200 basis points of the native value. This establishes only that the configured checks passed against supplied information.

## Next steps

Add [transaction intent](/docs/transaction-intent), learn the [policy engine](/docs/policy-engine), and handle [unknown outcomes](/docs/inspection-reports) before integrating a signing flow.
