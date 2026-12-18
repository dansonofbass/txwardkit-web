# Ethereum transaction inspection

Supported envelopes are legacy, EIP-2930 and EIP-1559.

## Structured request

```typescript
import { inspectEthereum } from 'txwardkit';
const report = inspectEthereum({
  transaction: {
    chainId: 1,
    to: '0x1111111111111111111111111111111111111111',
    value: 1_000_000n,
    gas: 21_000n,
    gasPrice: 10n,
  },
  policy: { allowedChainIds: [1], maxFee: 300_000n },
});
```

## Accepted fields

Structured fields are type, chainId, to, value, nonce, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, data and accessList. An optional request-level abi provides trusted decoding. feeContext can explicitly establish ethereum-l1 context for a known L1.

## Defaults and validation

Omitted value is zero; omitted data is 0x; omitted to denotes contract creation. Amounts are nonnegative bigint uint256. Chain ID and nonce are safe integers. Mixed-case address checksums are validated.

## Unsupported types

Blob, authorization and account-abstraction transactions are unsupported. Unknown fields and incompatible fee combinations raise typed errors.
