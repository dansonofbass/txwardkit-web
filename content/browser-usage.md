# Browser usage

Bundle the SDK into a client application. Inspection needs no provider or filesystem.

## Client imports

```typescript
const { inspectEthereum, parseJsonInput, serializeReport } =
  await import('txwardkit');
const transaction = parseJsonInput(transactionJson);
// Validate or narrow the unknown parsed value at your input boundary.
```

## Local execution

The [playground](/playground) uses the published package and executes inspection only after an explicit action. Transaction input is not uploaded, persisted or logged. The input editors are capped at 100,000 characters each.

## Keep reports live

Use policy, intent and decision functions from the same module instance. Exported JSON is for review; reinspect the original payload after transport.

## Application hardening

Use a worker or process boundary for hostile workloads, enforce size limits before parsing, authenticate supplied metadata and preserve the exact payload through signing. Custom rules remain trusted code.
