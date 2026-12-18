import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const read = (path) => readFileSync(`.sdk-source/${path}`, 'utf8');
const body = (path) =>
  read(path)
    .replace(/^# .+\r?\n/, '')
    .trim();
const btc = body('docs/bitcoin.md');
const eth = body('docs/ethereum.md');
const policies = body('docs/policies.md');
const intent = body('docs/intent.md');
const api = body('docs/api.md').replace(
  'Install the local tarball with `npm install ./txwardkit-0.1.0.tgz`.',
  'Install the pinned package with `npm install txwardkit@0.1.0`.',
);
const source = (title, intro, rest = '') =>
  `# ${title}\n\n${intro}\n\n${rest}\n`;
const pages = [
  [
    'introduction',
    'Introduction',
    'Getting started',
    source(
      'Introduction',
      'TxWardKit is an offline inspection and policy layer for Bitcoin and Ethereum. Supply a transaction, configuration and optional intent; receive normalized values and explicit findings. Your application controls signing and broadcasting.',
      `## Where it fits\n\nPlace inspection immediately before the signing boundary. Decode the payload, evaluate meaningful rules, compare intent, then bind the exact inspected payload to the payload your application signs.\n\n## What it does\n\n- Bitcoin raw transaction and PSBT v0 inspection.\n- Ethereum structured and serialized transaction inspection.\n- Exact integer monetary arithmetic.\n- Configurable policies, intent comparison and immutable reports.\n- A CLI and browser-compatible SDK.\n\n## Start building\n\n[Install the package](/docs/installation), run the [quick start](/docs/quick-start), or use the [playground](/playground).\n\n## Experimental status\n\nVersion 0.1.0 has not received an independent security audit. Static inspection cannot establish transaction safety. Read the [security model](/docs/security-model) before integration.`,
    ),
  ],
  [
    'installation',
    'Installation',
    'Getting started',
    source(
      'Installation',
      'Install the published SDK from npm. This website pins version 0.1.0.',
      `## npm\n\n\`\`\`sh\nnpm install txwardkit@0.1.0\n\`\`\`\n\n## Runtime support\n\nThe SDK targets Node.js 22.14+ and 24. It exports ESM, CommonJS and corresponding TypeScript declarations. Browser applications need a bundler; no filesystem or blockchain provider is required by the inspection library.\n\n## Import\n\n\`\`\`typescript\nimport { inspectEthereum, inspectBitcoin } from 'txwardkit';\nimport type { Report, Policy, Intent } from 'txwardkit';\n\`\`\`\n\n## Reproducibility\n\nCommit your package lockfile and use npm ci in continuous integration. The published package points to SDK revision d3368d362180a454d310b938788d2fee9ca1cf54.\n\nThe SDK's older README and changelog still describe prepublication status. npm availability was verified for this website; those historical notes do not change the package's experimental status.`,
    ),
  ],
  [
    'quick-start',
    'Quick Start',
    'Getting started',
    source(
      'Quick start',
      'Inspect a synthetic native Ethereum transfer and apply two checks.',
      `## Inspect\n\n\`\`\`typescript\nimport { inspectEthereum, applicationDecision, serializeReport } from 'txwardkit';\n\nconst report = inspectEthereum({\n  transaction: {\n    chainId: 1,\n    to: '0x1111111111111111111111111111111111111111',\n    value: 1_000_000_000_000_000_000n,\n    gas: 21_000n,\n    maxFeePerGas: 30_000_000_000n,\n  },\n  policy: { allowedChainIds: [1], maxFeeRatioBps: 200 },\n});\n\nconsole.log(applicationDecision(report)); // accept\nconsole.log(serializeReport(report));\n\`\`\`\n\n## Interpret the result\n\nThe maximum execution-gas cost is 630,000,000,000,000 wei. It is below 200 basis points of the native value. This establishes only that the configured checks passed against supplied information.\n\n## Next steps\n\nAdd [transaction intent](/docs/transaction-intent), learn the [policy engine](/docs/policy-engine), and handle [unknown outcomes](/docs/inspection-reports) before integrating a signing flow.`,
    ),
  ],
  [
    'core-concepts',
    'Core Concepts',
    'Getting started',
    source(
      'Core concepts',
      'Keep payloads, context, policy, intent and application decisions explicit.',
      `## Inspection\n\nInspection validates request shapes, decodes a supported payload and normalizes a chain-specific summary. Caller metadata remains caller metadata; inspection never upgrades it to verified chain state.\n\n## Monetary values\n\nProgrammatic money is bigint. Bitcoin uses satoshis; Ethereum native value and gas costs use wei. Token amounts remain token base units. JSON uses canonical unsigned decimal strings.\n\n## Policy and intent\n\nPolicy defines allowed boundaries. Intent expresses the specific expected transaction. Use withIntent to include intent findings in the report decision.\n\n## Live reports\n\nReports are frozen and carry a private runtime identity. Keep the live result from the same SDK entry for subsequent policy, intent and reporting APIs. JSON is a review record; reinspect original input after transport.\n\n## Application boundary\n\napplicationDecision rejects required unknowns by default. An empty or entirely inapplicable policy produces not_assessed. The caller remains responsible for the payload actually signed.`,
    ),
  ],
  [
    'bitcoin-overview',
    'Bitcoin Overview',
    'Bitcoin',
    source(
      'Bitcoin overview',
      'Inspect explicit transaction structure, UTXO references and output destinations.',
      `## Supported inputs\n\n${btc}\n\n## Continue\n\nSee [raw transactions](/docs/raw-bitcoin-transactions), [PSBT inspection](/docs/psbt-inspection) and [fee inspection](/docs/bitcoin-fee-inspection).`,
    ),
  ],
  [
    'raw-bitcoin-transactions',
    'Raw Bitcoin Transactions',
    'Bitcoin',
    source(
      'Raw Bitcoin transactions',
      'Use hexadecimal transaction data and an explicit network.',
      `## Request\n\n\`\`\`typescript\nimport { inspectBitcoin } from 'txwardkit';\nconst data = '0100000001' + '11'.repeat(32) +\n  '0000000000ffffffff010100000000000000015100000000';\nconst report = inspectBitcoin({\n  format: 'raw', data, network: 'mainnet',\n  policy: { maxFeeSats: 10_000n },\n});\nconsole.log(report.decision); // unknown\n\`\`\`\n\n## Previous outputs\n\nOptional prevouts entries contain txid, index, valueSats and optional script hex. All monetary values use bigint. Fees remain unknown until every input value is supplied. Duplicate or unused metadata and contradictory values are rejected.\n\n## Output structure\n\nOutputs expose exact values, hexadecimal scripts, classified script types and addresses when available. Outputs are never automatically labeled change.\n\n## Size semantics\n\nEmpty unlocking data remains an unsigned estimate. Presence of unlocking bytes establishes serialized size, without signature verification. Minimal lengths and monetary bounds are validated.`,
    ),
  ],
  [
    'psbt-inspection',
    'PSBT Inspection',
    'Bitcoin',
    source(
      'PSBT inspection',
      'Inspect PSBT v0 using hexadecimal or canonical Base64 encoding.',
      `## Request\n\n\`\`\`typescript\nimport { inspectBitcoin } from 'txwardkit';\n// psbtBase64 comes from your application or a synthetic fixture.\nconst report = inspectBitcoin({\n  format: 'psbt', data: psbtBase64, network: 'mainnet',\n  policy: { maxFeeSats: 10_000n },\n});\n\`\`\`\n\n## UTXO provenance\n\nWitness UTXO values and non-witness UTXO transactions can supply previous-output data. Non-witness transaction IDs and referenced indexes are checked locally. Conflicting metadata is rejected. Witness values alone cannot prove the previous transaction's value.\n\n## Finalized inputs\n\nFinalized PSBT extraction supplies weight and virtual size for fee accounting without checking signatures. Unsigned-size estimates do not satisfy final-size fee-rate policies.\n\n## Limits\n\nPSBT v2 is unsupported. Canonical framing, key types, witness lengths and finalized witness vectors are checked for truncation and trailing data. See the [Bitcoin overview](/docs/bitcoin-overview) for full semantics.`,
    ),
  ],
  [
    'bitcoin-fee-inspection',
    'Bitcoin Fee Inspection',
    'Bitcoin',
    source(
      'Bitcoin fee inspection',
      'Fee equals the sum of input values minus the sum of output values.',
      `## Required information\n\nSupply every previous-output value through prevouts or PSBT metadata. If any value is missing, fee-dependent checks produce unknown. Contradictory metadata or a negative fee raises an error.\n\n## Policy example\n\n\`\`\`typescript\nconst policy = {\n  maxFeeSats: 10_000n,\n  maxFeeRateSatsPerVbyte: 20n,\n  intendedRecipientAmountSats: 100_000n,\n  maxFeeRatioBps: 100,\n};\n\`\`\`\n\n## Exact comparisons\n\nFee-rate limits compare fee <= limit × virtualSize. The summary exposes numeratorSats and denominatorVbytes without floating-point rounding. Final size is required; unsigned virtual size never substitutes for it.\n\n## Change and total spend\n\nmaxTotalSpend includes all outputs plus fee, including possible change. Ratios require intendedRecipientAmountSats, supplied explicitly and excluding change. No automatic recipient or change inference is performed.`,
    ),
  ],
  [
    'ethereum-overview',
    'Ethereum Overview',
    'Ethereum',
    source(
      'Ethereum overview',
      'Inspect a structured unsigned request or serialized Ethereum transaction.',
      `## Supported transaction model\n\n${eth}\n\n## Continue\n\nSee [transaction inspection](/docs/ethereum-transaction-inspection), [ERC-20](/docs/erc-20-inspection), and [fees](/docs/ethereum-fee-inspection).`,
    ),
  ],
  [
    'ethereum-transaction-inspection',
    'Ethereum Transaction Inspection',
    'Ethereum',
    source(
      'Ethereum transaction inspection',
      'Supported envelopes are legacy, EIP-2930 and EIP-1559.',
      `## Structured request\n\n\`\`\`typescript\nimport { inspectEthereum } from 'txwardkit';\nconst report = inspectEthereum({\n  transaction: {\n    chainId: 1, to: '0x1111111111111111111111111111111111111111',\n    value: 1_000_000n, gas: 21_000n, gasPrice: 10n,\n  },\n  policy: { allowedChainIds: [1], maxFee: 300_000n },\n});\n\`\`\`\n\n## Accepted fields\n\nStructured fields are type, chainId, to, value, nonce, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, data and accessList. An optional request-level abi provides trusted decoding. feeContext can explicitly establish ethereum-l1 context for a known L1.\n\n## Defaults and validation\n\nOmitted value is zero; omitted data is 0x; omitted to denotes contract creation. Amounts are nonnegative bigint uint256. Chain ID and nonce are safe integers. Mixed-case address checksums are validated.\n\n## Unsupported types\n\nBlob, authorization and account-abstraction transactions are unsupported. Unknown fields and incompatible fee combinations raise typed errors.`,
    ),
  ],
  [
    'erc-20-inspection',
    'ERC-20 Inspection',
    'Ethereum',
    source(
      'ERC-20 inspection',
      'Decode transfer, approve and transferFrom calldata into token-call fields.',
      `## Reported fields\n\nsummary.tokenCall includes method, amount, unlimitedApproval and the relevant recipient, spender or from address. Amount is in token base units; the SDK does not fetch decimals or establish token identity.\n\n## Approval restrictions\n\n\`\`\`typescript\nconst policy = {\n  allowedTokenSpenders: ['0x1111111111111111111111111111111111111111'],\n  allowUnlimitedApprovals: false,\n  allowUnknownCalldata: false,\n};\n\`\`\`\n\n## Canonical calldata\n\nRecognized calls must round-trip through canonical ABI encoding, with exact argument lengths and zero address padding. Unlimited approval is the all-ones uint256 amount; other large allowances may still need restrictions.\n\n## Trust boundary\n\nA selector does not prove contract behavior. Recognized ERC-20 calls produce a visible warning. Trusted ABI decoding can describe additional functions; it does not simulate execution. For intent, supply exact calldata and explicit expected approval amounts.`,
    ),
  ],
  [
    'ethereum-fee-inspection',
    'Ethereum Fee Inspection',
    'Ethereum',
    source(
      'Ethereum fee inspection',
      'The reported fee is maximum execution-gas cost, rather than a measured charge.',
      `## Calculation\n\nLegacy and EIP-2930 use gas × gasPrice. EIP-1559 uses gas × maxFeePerGas. Missing parameters yield unknown; multiplication must fit uint256.\n\n## Configuration\n\nUse maxExecutionGasCostWei or the common maxFee for a ceiling. maxValueWei restricts native value. maxTotalSpend compares native value plus maximum execution-gas cost when L1 context is known.\n\n## Fee ratios\n\nmaxFeeRatioBps compares gas costs against positive native value using integer arithmetic. Zero native value is not applicable. Token base units never enter a wei ratio.\n\n## Context\n\nChain ID 1 establishes Ethereum mainnet L1 context. Other chains require an explicit request-level feeContext: 'ethereum-l1' for total-spend checks. Never assert this for an L2. No L2 fee accounting, intrinsic-gas checks, base-fee validation or balance checks are performed.`,
    ),
  ],
  [
    'policy-engine',
    'Policy Engine',
    'Policies & reports',
    source(
      'Policy engine',
      'Validate strict configuration and evaluate application-defined boundaries.',
      `## Configuration and aggregation\n\n${policies}\n\n## Use a live report\n\n\`\`\`typescript\nimport { definePolicy, evaluatePolicy } from 'txwardkit';\nconst policy = definePolicy({ maxFee: 300_000n });\n// report must be the live inspection result from this SDK entry.\nconst evaluated = evaluatePolicy(report, policy);\n\`\`\``,
    ),
  ],
  [
    'custom-policies',
    'Custom Policies',
    'Policies & reports',
    source(
      'Custom policies',
      'Custom rules are trusted synchronous application code.',
      `## Rule example\n\n\`\`\`typescript\nimport { evaluatePolicy } from 'txwardkit';\nimport type { CustomRule } from 'txwardkit';\nconst review: CustomRule = () => ({\n  ruleId: 'app.review', status: 'warning', severity: 'warning',\n  required: false, message: 'Manual review requested',\n  evidence: {}, provenance: ['application'], assumptions: [],\n});\nconst evaluated = evaluatePolicy(report, {}, [review]);\n\`\`\`\n\n## Contract\n\nRules receive a cloned summary and return a complete Finding. Pass at most 10,000 functions as the third argument to evaluatePolicy. Promises, thrown exceptions and malformed findings raise CUSTOM_RULE_ERROR; malformed rule containers raise INVALID_INPUT.\n\n## Trust\n\nRules are not sandboxed plugins. No executable string expressions are accepted. A required blocked or unknown finding participates in the report's aggregate decision. Optional blocked or unknown findings become visible warnings.`,
    ),
  ],
  [
    'transaction-intent',
    'Transaction Intent',
    'Policies & reports',
    source(
      'Transaction intent',
      'Compare expected transaction details with the inspected payload.',
      `## Supported fields\n\n${intent}\n\n## Example\n\n\`\`\`typescript\nimport { withIntent, applicationDecision } from 'txwardkit';\nconst checked = withIntent(report, {\n  chain: 'ethereum', chainId: 1,\n  recipient: '0x1111111111111111111111111111111111111111',\n  valueWei: 1_000_000n,\n});\nconsole.log(applicationDecision(checked));\n\`\`\`\n\n## Signing boundary\n\nAlways ensure the final signed payload matches the inspected input. Reinspect transported input rather than reconstructing a live report from JSON.`,
    ),
  ],
  [
    'inspection-reports',
    'Inspection Reports',
    'Policies & reports',
    source(
      'Inspection reports',
      'Reports combine normalized transaction information with policy and intent findings.',
      `## Shape\n\nA Report includes schemaVersion, chain, inputFormat, summary, fee, policyFindings, intentFindings, decision, missingInformation, assumptions, unsupportedFeatures and limitations.\n\n## Decisions\n\n| Decision | Meaning |\n| --- | --- |\n| passed | Required applicable checks passed |\n| blocked | A required finding blocked |\n| unknown | Required information is missing |\n| warning | Visible warnings remain |\n| not_assessed | No applicable assessment |\n\nRequired blocked findings take precedence, then required unknowns, warnings, passed and not_assessed. applicationDecision returns accept, reject or not_assessed, rejecting required unknowns by default.\n\n## Export\n\n\`\`\`typescript\nimport { serializeReport, formatReport } from 'txwardkit';\nconst json = serializeReport(report);\nconst text = formatReport(report);\nconst markdown = formatReport(report, 'markdown');\nconst redacted = serializeReport(report, { redact: true });\n\`\`\`\n\nJSON bigint values become decimal strings. Redaction removes summary, evidence and provenance. Review records are not portable authorization tokens.\n\n## Immutability\n\nLive reports are frozen with a private identity. Copies, JSON reconstruction and reports from a separate SDK instance are rejected by report-consuming APIs.`,
    ),
  ],
  [
    'error-handling',
    'Error Handling',
    'Policies & reports',
    source(
      'Error handling',
      'Malformed input throws typed exceptions. Missing information remains visible in reports.',
      `## Catch typed errors\n\n\`\`\`typescript\nimport { inspectEthereum, TxWardKitError } from 'txwardkit';\ntry {\n  inspectEthereum({ transaction: '0x' });\n} catch (error) {\n  if (error instanceof TxWardKitError) {\n    console.error(error.code, error.message);\n  } else { throw error; }\n}\n\`\`\`\n\n## Codes\n\n| Code | Cause |\n| --- | --- |\n| INVALID_INPUT | Malformed request, option or configuration |\n| INVALID_TRANSACTION | Invalid transaction encoding |\n| UNSUPPORTED_TYPE | Unsupported envelope or PSBT version |\n| INCONSISTENT_UTXO | Contradictory previous-output information |\n| INPUT_LIMIT | Resource bound exceeded |\n| CUSTOM_RULE_ERROR | Rule threw or returned an invalid finding |\n\n## Unknown is a result\n\nA missing fee is not necessarily malformed input. Read missingInformation and finding remediation, then use applicationDecision to apply fail-closed behavior. Do not convert exceptions or unknowns into passing results.`,
    ),
  ],
  [
    'cli-reference',
    'CLI Reference',
    'Integration',
    source(
      'CLI reference',
      'The package includes the txwardkit executable.',
      `## Commands and JSON\n\n${body('docs/cli.md')}\n\n## Help\n\n\`\`\`sh\ntxwardkit --help\ntxwardkit --version\n\`\`\``,
    ),
  ],
  [
    'api-reference',
    'API Reference',
    'Integration',
    source(
      'API reference',
      'Public exports from txwardkit 0.1.0.',
      `## Exported functions\n\n${api}`,
    ),
  ],
  [
    'typescript-types',
    'TypeScript Types',
    'Integration',
    source(
      'TypeScript types',
      'Import public types from the package root.',
      `## Exports\n\n\`\`\`typescript\nimport type {\n  Report, Finding, Summary, BitcoinSummary, EthereumSummary,\n  BitcoinRequest, EthereumRequest, Policy, Intent, CustomRule,\n  ErrorCode,\n} from 'txwardkit';\n\`\`\`\n\n## Discriminated summaries\n\nSummary is BitcoinSummary | EthereumSummary, discriminated by chain. Narrow report.summary.chain before accessing chain-specific fields. Finding status is passed, warning, blocked, unknown or not_applicable. The aggregate Report decision also supports not_assessed.\n\n## Full declarations\n\nThe following is the exact public report/type model from the pinned SDK source. Request and configuration types are inferred from strict Zod schemas.\n\n\`\`\`typescript\n${read('src/types.ts')}\n\`\`\``,
    ),
  ],
  [
    'browser-usage',
    'Browser Usage',
    'Integration',
    source(
      'Browser usage',
      'Bundle the SDK into a client application. Inspection needs no provider or filesystem.',
      `## Client imports\n\n\`\`\`typescript\nconst { inspectEthereum, parseJsonInput, serializeReport } =\n  await import('txwardkit');\nconst transaction = parseJsonInput(transactionJson);\n// Validate or narrow the unknown parsed value at your input boundary.\n\`\`\`\n\n## Local execution\n\nThe [playground](/playground) uses the published package and executes inspection only after an explicit action. Transaction input is not uploaded, persisted or logged. The input editors are capped at 100,000 characters each.\n\n## Keep reports live\n\nUse policy, intent and decision functions from the same module instance. Exported JSON is for review; reinspect the original payload after transport.\n\n## Application hardening\n\nUse a worker or process boundary for hostile workloads, enforce size limits before parsing, authenticate supplied metadata and preserve the exact payload through signing. Custom rules remain trusted code.`,
    ),
  ],
  [
    'nodejs-usage',
    'Node.js Usage',
    'Integration',
    source(
      'Node.js usage',
      'Use Node.js 22.14+ or 24 with ESM or CommonJS.',
      `## ESM\n\n\`\`\`javascript\nimport { inspectEthereum, applicationDecision } from 'txwardkit';\nconst report = inspectEthereum({\n  transaction: { chainId: 1, to: '0x1111111111111111111111111111111111111111', value: 1n },\n  policy: { allowedChainIds: [1] },\n});\nconsole.log(applicationDecision(report));\n\`\`\`\n\n## CommonJS\n\n\`\`\`javascript\nconst { inspectBitcoin } = require('txwardkit');\n\`\`\`\n\n## JSON boundaries\n\nRead transaction JSON in your application or use the CLI. Pass monetary fields through parseJsonInput so canonical decimal strings become bigint. Guard upstream request size; never request keys or signing credentials for inspection.\n\n## Service integration\n\nThe inspection library requires no database or RPC. Apply explicit limits and process isolation for untrusted service inputs. Protect reports because normalized transaction details can still be sensitive.`,
    ),
  ],
  [
    'security-model',
    'Security Model',
    'Project',
    source(
      'Security model',
      'Understand the inspection boundary before using a report to gate signing.',
      `## Threat model\n\n${body('docs/threat-model.md')}\n\n## Responsible disclosure\n\nDo not post exploitable vulnerabilities or private transaction data in public issues. Use the SDK repository Security tab's private reporting action if available. Otherwise contact the maintainer through an existing private channel and request a disclosure route before sharing details. No response SLA is asserted.`,
    ),
  ],
  [
    'known-limitations',
    'Known Limitations',
    'Project',
    source(
      'Known limitations',
      'A passing result means that supplied checks passed against supplied information.',
      `## Outside scope\n\n- Signing, broadcasting and wallet custody.\n- Signature, consensus, balance, unspentness and nonce-state verification.\n- Execution simulation or proof of contract behavior.\n- L2 fee accounting, blobs, authorization transactions and account abstraction.\n- PSBT v2 and automatic change detection.\n\n## Information and trust\n\nBitcoin fees need every input value. Fee-rate policies need final size. Caller UTXO data, trusted ABI, policy and intent require application trust. Recognized ERC-20 selectors do not establish code behavior or token identity.\n\n## Runtime identity\n\nLive result identity is an in-process integrity boundary. It is not cryptographic authorization and cannot isolate malicious code executing in the same application.\n\n## Experimental status\n\nVersion 0.1.0 has not received an independent audit. Do not infer universal transaction safety, external verification or production suitability from a passed report.`,
    ),
  ],
  [
    'troubleshooting',
    'Troubleshooting',
    'Project',
    source(
      'Troubleshooting',
      'Start with the typed error or required unknown finding.',
      `## Why is a Bitcoin fee unknown?\n\nAt least one input value is missing. Supply matching prevouts or authenticated PSBT metadata for every input. For fee rate, provide final serialized size rather than relying on an unsigned estimate.\n\n## Why is total spend unknown on Ethereum?\n\nL1 context may be missing. Chain ID 1 establishes mainnet context. Assert feeContext: 'ethereum-l1' only for a chain you know uses that model; never assert it for an L2.\n\n## Why was monetary JSON rejected?\n\nUse canonical unsigned decimal strings, without signs, fractions, exponents or leading zeros. Pass JSON through parseJsonInput. Chain ID and nonce remain safe integer numbers.\n\n## Why was a copied report rejected?\n\nReport-consuming APIs require a full live result from the same loaded SDK entry. Keep the original result or reinspect the original input. Object spreads and JSON round trips lose runtime identity.\n\n## Why is a valid payload not assessed?\n\nNo applicable checks were configured. Add meaningful policy or intent. A structurally valid transaction alone is not a policy assessment.\n\n## Reporting an issue\n\nShare a minimal synthetic reproduction, SDK version, error code and expected result. Do not share private transactions, keys or seed phrases.`,
    ),
  ],
  [
    'contributing',
    'Contributing',
    'Project',
    source(
      'Contributing',
      'Keep changes focused, reproducible and aligned with the static inspection boundary.',
      `## Website\n\nThe website source is [dansonofbass/txwardkit-web](https://github.com/dansonofbass/txwardkit-web). Use Node 24, run npm ci, then npm run dev. Before submitting, run lint, typecheck, test and build. Documentation lives in content/ and its navigation in lib/docs.ts.\n\n## SDK\n\nThe SDK source is [TxWardKit/txwardkit](https://github.com/TxWardKit/txwardkit). Follow its [contribution instructions](https://github.com/TxWardKit/txwardkit/blob/main/CONTRIBUTING.md) for SDK-specific changes and validation. This website does not modify the SDK.\n\n## Reproductions\n\nUse synthetic fixtures without private keys, real funds or wallet information. Explain observed behavior and expected behavior. Keep security reports out of public issues; see [security](/docs/security-model).\n\n## Documentation provenance\n\nContent derives from SDK revision d3368d362180a454d310b938788d2fee9ca1cf54, with original MIT attribution retained. Publication references were updated after verifying npm availability.`,
    ),
  ],
  [
    'changelog',
    'Changelog',
    'Project',
    source(
      'Changelog',
      'SDK changes from the repository changelog. npm version 0.1.0 is published; the upstream heading still says unreleased.',
      `## SDK 0.1.0\n\n${body('CHANGELOG.md').replace(/^## 0\.1\.0[^\n]*\n/, '')}\n\n## Website\n\nThe website adds responsive documentation, SVG inspection diagrams and a local browser playground using the published SDK. This is separate from the SDK release history.`,
    ),
  ],
  [
    'license',
    'License',
    'Project',
    source(
      'License',
      'TxWardKit is MIT licensed. The upstream attribution is retained below.',
      `## SDK license\n\n\`\`\`text\n${read('LICENSE')}\n\`\`\`\n\n## Fonts and artwork\n\nUbuntu and Ubuntu Mono are distributed under the Ubuntu Font Licence. See THIRD_PARTY_NOTICES.md in the website repository. Brand artwork is reconstructed from the supplied TxWardKit reference assets. Protocol marks are rendered as Unicode text.`,
    ),
  ],
];
mkdirSync('content', { recursive: true });
for (const [slug, , , text] of pages) writeFileSync(`content/${slug}.md`, text);
writeFileSync(
  'lib/docs.ts',
  `// Content is derived from the pinned SDK; see README for the update procedure.\nexport const docs = ${JSON.stringify(
    pages.map(([slug, title, group]) => ({ slug, title, group })),
    null,
    2,
  )} as const;\nexport type DocSlug = typeof docs[number]['slug'];\n`,
);
console.log(`Created ${pages.length} documentation pages.`);
