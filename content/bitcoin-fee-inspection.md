# Bitcoin fee inspection

Fee equals the sum of input values minus the sum of output values.

## Required information

Supply every previous-output value through prevouts or PSBT metadata. If any value is missing, fee-dependent checks produce unknown. Contradictory metadata or a negative fee raises an error.

## Policy example

```typescript
const policy = {
  maxFeeSats: 10_000n,
  maxFeeRateSatsPerVbyte: 20n,
  intendedRecipientAmountSats: 100_000n,
  maxFeeRatioBps: 100,
};
```

## Exact comparisons

Fee-rate limits compare fee <= limit × virtualSize. The summary exposes numeratorSats and denominatorVbytes without floating-point rounding. Final size is required; unsigned virtual size never substitutes for it.

## Change and total spend

maxTotalSpend includes all outputs plus fee, including possible change. Ratios require intendedRecipientAmountSats, supplied explicitly and excluding change. No automatic recipient or change inference is performed.
