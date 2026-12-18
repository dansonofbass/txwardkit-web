# TypeScript types

Import public types from the package root.

## Exports

```typescript
import type {
  Report,
  Finding,
  Summary,
  BitcoinSummary,
  EthereumSummary,
  BitcoinRequest,
  EthereumRequest,
  Policy,
  Intent,
  CustomRule,
  ErrorCode,
} from 'txwardkit';
```

## Discriminated summaries

Summary is BitcoinSummary | EthereumSummary, discriminated by chain. Narrow report.summary.chain before accessing chain-specific fields. Finding status is passed, warning, blocked, unknown or not_applicable. The aggregate Report decision also supports not_assessed.

## Full declarations

The following is the exact public report/type model from the pinned SDK source. Request and configuration types are inferred from strict Zod schemas.

```typescript
export type Status =
  'passed' | 'warning' | 'blocked' | 'unknown' | 'not_applicable';
export interface Finding {
  ruleId: string;
  status: Status;
  severity: 'info' | 'warning' | 'error';
  required: boolean;
  message: string;
  evidence: Record<string, unknown>;
  provenance: string[];
  assumptions: string[];
  remediation?: string;
}
export interface BitcoinOutput {
  valueSats: bigint;
  script: string;
  scriptType: string;
  address?: string;
}
export interface BitcoinSummary {
  chain: 'bitcoin';
  network: 'mainnet' | 'testnet' | 'regtest';
  version: number;
  locktime: number;
  inputs: {
    txid: string;
    index: number;
    sequence: number;
    valueSats?: bigint;
    provenance: string;
  }[];
  outputs: BitcoinOutput[];
  duplicateInputs: boolean;
  signalsRbf: boolean;
  outputTotal: bigint;
  fee?: bigint;
  weight?: number;
  virtualSize?: number;
  unsignedVirtualSize: number;
  sizeKind: 'final' | 'unsigned';
  feeRate?: { numeratorSats: bigint; denominatorVbytes: number };
}
export interface EthereumSummary {
  chain: 'ethereum';
  feeContext: 'ethereum-l1' | 'unknown';
  type: string;
  chainId?: number;
  recipient?: string;
  value: bigint;
  nonce?: number;
  gas?: bigint;
  gasPrice?: bigint;
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
  fee?: bigint;
  data: string;
  selector?: string;
  contractCreation: boolean;
  calldataKnown: boolean;
  tokenCall?: {
    method: 'transfer' | 'approve' | 'transferFrom';
    recipient?: string;
    spender?: string;
    from?: string;
    amount: bigint;
    unlimitedApproval: boolean;
  };
  abiCall?: { functionName: string; args?: readonly unknown[] };
}
export type Summary = BitcoinSummary | EthereumSummary;
export interface Report {
  schemaVersion: '1';
  chain: 'bitcoin' | 'ethereum';
  inputFormat: string;
  summary: Summary;
  fee: {
    status: 'known' | 'unknown';
    value?: bigint;
    unit: 'satoshis' | 'wei';
    kind: 'exact' | 'maximum-execution-gas';
    provenance: string[];
  };
  policyFindings: Finding[];
  intentFindings: Finding[];
  decision: 'passed' | 'warning' | 'blocked' | 'unknown' | 'not_assessed';
  missingInformation: string[];
  assumptions: string[];
  unsupportedFeatures: string[];
  limitations: string[];
}
export type CustomRule = (summary: Readonly<Summary>) => Finding;
```
