# PSBT inspection

Inspect PSBT v0 using hexadecimal or canonical Base64 encoding.

## Request

```typescript
import { inspectBitcoin } from 'txwardkit';
// psbtBase64 comes from your application or a synthetic fixture.
const report = inspectBitcoin({
  format: 'psbt',
  data: psbtBase64,
  network: 'mainnet',
  policy: { maxFeeSats: 10_000n },
});
```

## UTXO provenance

Witness UTXO values and non-witness UTXO transactions can supply previous-output data. Non-witness transaction IDs and referenced indexes are checked locally. Conflicting metadata is rejected. Witness values alone cannot prove the previous transaction's value.

## Finalized inputs

Finalized PSBT extraction supplies weight and virtual size for fee accounting without checking signatures. Unsigned-size estimates do not satisfy final-size fee-rate policies.

## Limits

PSBT v2 is unsupported. Canonical framing, key types, witness lengths and finalized witness vectors are checked for truncation and trailing data. See the [Bitcoin overview](/docs/bitcoin-overview) for full semantics.
