# Error handling

Malformed input throws typed exceptions. Missing information remains visible in reports.

## Catch typed errors

```typescript
import { inspectEthereum, TxWardKitError } from 'txwardkit';
try {
  inspectEthereum({ transaction: '0x' });
} catch (error) {
  if (error instanceof TxWardKitError) {
    console.error(error.code, error.message);
  } else {
    throw error;
  }
}
```

## Codes

| Code                | Cause                                      |
| ------------------- | ------------------------------------------ |
| INVALID_INPUT       | Malformed request, option or configuration |
| INVALID_TRANSACTION | Invalid transaction encoding               |
| UNSUPPORTED_TYPE    | Unsupported envelope or PSBT version       |
| INCONSISTENT_UTXO   | Contradictory previous-output information  |
| INPUT_LIMIT         | Resource bound exceeded                    |
| CUSTOM_RULE_ERROR   | Rule threw or returned an invalid finding  |

## Unknown is a result

A missing fee is not necessarily malformed input. Read missingInformation and finding remediation, then use applicationDecision to apply fail-closed behavior. Do not convert exceptions or unknowns into passing results.
