# Transaction intent

Compare expected transaction details with the inspected payload.

## Supported fields

Ethereum intent fields: `chain: 'ethereum'`, optional `chainId`, `recipient`, `valueWei`, `data`, `allowContractCreation`, `tokenSpender`, `approvalAmount`. Supplied fields are compared exactly; addresses are case normalized. A requested but missing chain ID is unknown. Native value mismatch is blocked. Calldata defaults to empty, creation defaults to forbidden, and approvals require an explicit amount. To authorize a token operation, supply its exact calldata as well as any approval expectations.

Bitcoin intent fields: `chain: 'bitcoin'`, `outputs`, optional `allowAdditionalOutputs`. Each expected output has exactly one of `address` or hexadecimal `script`, plus bigint `valueSats`. Each actual output can satisfy only one expectation. Repeated outputs must match values and counts. Extra outputs are blocked unless explicitly allowed. There is no implicit change exemption.

`compareIntent` returns findings without modifying the report. Use `withIntent` to include the findings in `applicationDecision`. Comparison covers only the supplied intent and supported static fields. A passing comparison cannot establish actual contract behavior, recipient ownership, or blockchain state.

## Example

```typescript
import { withIntent, applicationDecision } from 'txwardkit';
const checked = withIntent(report, {
  chain: 'ethereum',
  chainId: 1,
  recipient: '0x1111111111111111111111111111111111111111',
  valueWei: 1_000_000n,
});
console.log(applicationDecision(checked));
```

## Signing boundary

Always ensure the final signed payload matches the inspected input. Reinspect transported input rather than reconstructing a live report from JSON.
