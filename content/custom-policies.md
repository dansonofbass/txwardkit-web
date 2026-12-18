# Custom policies

Custom rules are trusted synchronous application code.

## Rule example

```typescript
import { evaluatePolicy } from 'txwardkit';
import type { CustomRule } from 'txwardkit';
const review: CustomRule = () => ({
  ruleId: 'app.review',
  status: 'warning',
  severity: 'warning',
  required: false,
  message: 'Manual review requested',
  evidence: {},
  provenance: ['application'],
  assumptions: [],
});
const evaluated = evaluatePolicy(report, {}, [review]);
```

## Contract

Rules receive a cloned summary and return a complete Finding. Pass at most 10,000 functions as the third argument to evaluatePolicy. Promises, thrown exceptions and malformed findings raise CUSTOM_RULE_ERROR; malformed rule containers raise INVALID_INPUT.

## Trust

Rules are not sandboxed plugins. No executable string expressions are accepted. A required blocked or unknown finding participates in the report's aggregate decision. Optional blocked or unknown findings become visible warnings.
