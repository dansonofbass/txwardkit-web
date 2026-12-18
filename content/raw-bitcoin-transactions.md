# Raw Bitcoin transactions

Use hexadecimal transaction data and an explicit network.

## Request

```typescript
import { inspectBitcoin } from 'txwardkit';
const data =
  '0100000001' +
  '11'.repeat(32) +
  '0000000000ffffffff010100000000000000015100000000';
const report = inspectBitcoin({
  format: 'raw',
  data,
  network: 'mainnet',
  policy: { maxFeeSats: 10_000n },
});
console.log(report.decision); // unknown
```

## Previous outputs

Optional prevouts entries contain txid, index, valueSats and optional script hex. All monetary values use bigint. Fees remain unknown until every input value is supplied. Duplicate or unused metadata and contradictory values are rejected.

## Output structure

Outputs expose exact values, hexadecimal scripts, classified script types and addresses when available. Outputs are never automatically labeled change.

## Size semantics

Empty unlocking data remains an unsigned estimate. Presence of unlocking bytes establishes serialized size, without signature verification. Minimal lengths and monetary bounds are validated.
