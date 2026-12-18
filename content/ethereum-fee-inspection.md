# Ethereum fee inspection

The reported fee is maximum execution-gas cost, rather than a measured charge.

## Calculation

Legacy and EIP-2930 use gas × gasPrice. EIP-1559 uses gas × maxFeePerGas. Missing parameters yield unknown; multiplication must fit uint256.

## Configuration

Use maxExecutionGasCostWei or the common maxFee for a ceiling. maxValueWei restricts native value. maxTotalSpend compares native value plus maximum execution-gas cost when L1 context is known.

## Fee ratios

maxFeeRatioBps compares gas costs against positive native value using integer arithmetic. Zero native value is not applicable. Token base units never enter a wei ratio.

## Context

Chain ID 1 establishes Ethereum mainnet L1 context. Other chains require an explicit request-level feeContext: 'ethereum-l1' for total-spend checks. Never assert this for an L2. No L2 fee accounting, intrinsic-gas checks, base-fee validation or balance checks are performed.
