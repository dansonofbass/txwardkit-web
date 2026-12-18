# Inspection reports

Reports combine normalized transaction information with policy and intent findings.

## Shape

A Report includes schemaVersion, chain, inputFormat, summary, fee, policyFindings, intentFindings, decision, missingInformation, assumptions, unsupportedFeatures and limitations.

## Decisions

| Decision     | Meaning                           |
| ------------ | --------------------------------- |
| passed       | Required applicable checks passed |
| blocked      | A required finding blocked        |
| unknown      | Required information is missing   |
| warning      | Visible warnings remain           |
| not_assessed | No applicable assessment          |

Required blocked findings take precedence, then required unknowns, warnings, passed and not_assessed. applicationDecision returns accept, reject or not_assessed, rejecting required unknowns by default.

## Export

```typescript
import { serializeReport, formatReport } from 'txwardkit';
const json = serializeReport(report);
const text = formatReport(report);
const markdown = formatReport(report, 'markdown');
const redacted = serializeReport(report, { redact: true });
```

JSON bigint values become decimal strings. Redaction removes summary, evidence and provenance. Review records are not portable authorization tokens.

## Immutability

Live reports are frozen with a private identity. Copies, JSON reconstruction and reports from a separate SDK instance are rejected by report-consuming APIs.
