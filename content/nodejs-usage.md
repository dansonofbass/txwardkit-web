# Node.js usage

Use Node.js 22.14+ or 24 with ESM or CommonJS.

## ESM

```javascript
import { inspectEthereum, applicationDecision } from 'txwardkit';
const report = inspectEthereum({
  transaction: {
    chainId: 1,
    to: '0x1111111111111111111111111111111111111111',
    value: 1n,
  },
  policy: { allowedChainIds: [1] },
});
console.log(applicationDecision(report));
```

## CommonJS

```javascript
const { inspectBitcoin } = require('txwardkit');
```

## JSON boundaries

Read transaction JSON in your application or use the CLI. Pass monetary fields through parseJsonInput so canonical decimal strings become bigint. Guard upstream request size; never request keys or signing credentials for inspection.

## Service integration

The inspection library requires no database or RPC. Apply explicit limits and process isolation for untrusted service inputs. Protect reports because normalized transaction details can still be sensitive.
