import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  ShieldCheck,
  Fingerprint,
  Terminal,
  GitBranch,
  Cpu,
  Check,
  CircleHelp,
  X,
  LockKeyhole,
} from 'lucide-react';
import { Engine } from '@/components/engine';
import { Motion } from '@/components/motion';
import { Protocols } from '@/components/protocols';
import { CodeExample } from '@/components/code-example';
import { Markdown } from '@/components/markdown';
import { ethereumCode, bitcoinCode, cliCode } from '@/lib/examples';
import { CopyButton } from '@/components/copy-button';
import { site, siteUrl } from '@/lib/site';
export const metadata = { alternates: { canonical: siteUrl()?.href } };
export default function Home() {
  return (
    <main id="main">
      <Motion>
        <div className="container">
          <div className="package-strip">
            <span>
              <span className="status-square" /> txwardkit <b>v0.1.0</b>
            </span>
            <span>
              TypeScript <i>/</i> MIT licensed <i>/</i> Offline by design
            </span>
            <a href={site.npm}>
              View package <ArrowUpRight size={13} />
            </a>
          </div>
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="online-dot" /> TRANSACTION INSPECTION, BEFORE
                SIGNING
              </div>
              <h1>
                Inspect before
                <br />
                you <span>sign.</span>
              </h1>
              <p className="hero-description">
                Offline transaction inspection and configurable policy
                enforcement for Bitcoin and Ethereum.
              </p>
              <div className="button-row">
                <Link className="button primary" href="/docs/quick-start">
                  Read the documentation <ArrowRight size={17} />
                </Link>
                <a className="button secondary" href={site.sdk}>
                  View on GitHub <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="install-command">
                <span className="prompt">$</span>
                <code>npm install txwardkit</code>
                <CopyButton
                  text="npm install txwardkit"
                  label="Copy install command"
                />
              </div>
              <div className="hero-flags">
                <span>₿ Bitcoin</span>
                <span>Ξ Ethereum</span>
                <span>
                  <LockKeyhole size={12} /> No wallet connection
                </span>
              </div>
            </div>
            <Engine />
          </section>
          <div className="hero-caption">
            <span>
              TRANSACTIONS ARE COMPLEX.
              <br />
              <b>YOUR INTENT SHOULDN’T BE.</b>
            </span>
            <p>
              A small, explicit inspection boundary between a transaction
              <br className="desktop-break" /> and the application that signs
              it.
            </p>
            <span className="mono">01 — OVERVIEW ↓</span>
          </div>

          <section className="section overview" data-reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  01 / KNOW WHAT CROSSES THE BOUNDARY
                </span>
                <h2>Make the transaction explicit.</h2>
              </div>
              <p>
                Decode the payload. Apply your rules.
                <br />
                Decide with the evidence in front of you.
              </p>
            </div>
            <div className="feature-columns">
              {[
                {
                  icon: Braces,
                  title: 'Inspect the payload',
                  text: 'Normalize transaction fields, output scripts, calldata and fee information into a consistent, immutable report.',
                  label: 'DECODE → NORMALIZE',
                },
                {
                  icon: ShieldCheck,
                  title: 'Enforce your policy',
                  text: 'Set exact limits for amounts, fees and recipients. Keep missing information visible instead of assuming a pass.',
                  label: 'CONFIGURE → EVALUATE',
                },
                {
                  icon: Fingerprint,
                  title: 'Compare your intent',
                  text: 'Match the transaction against expected values and destinations. Surface unexpected differences before signing.',
                  label: 'EXPECT → COMPARE',
                },
              ].map(({ icon: Icon, title, text, label }) => (
                <article key={title}>
                  <Icon size={26} strokeWidth={1.3} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="mono small">{label}</span>
                </article>
              ))}
            </div>
          </section>

          <Protocols />

          <section className="section policy-section" data-reveal>
            <div>
              <span className="eyebrow">
                03 / YOUR APPLICATION. YOUR RULES.
              </span>
              <h2>
                A policy engine that
                <br />
                doesn’t guess.
              </h2>
              <p>
                Use strict configuration for recipient lists, native amounts,
                fee ceilings and protocol-specific restrictions. Compose trusted
                synchronous rules when your application needs more.
              </p>
              <Link className="text-link" href="/docs/policy-engine">
                Configure a policy <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="policy-stack">
              <div className="mini-toolbar">
                <span>POLICY EVALUATION</span>
                <span>ILLUSTRATIVE</span>
              </div>
              <div>
                <Check size={17} />
                <code>allowedChainIds: [1]</code>
                <span className="status passed">Passed</span>
              </div>
              <div>
                <X size={17} />
                <code>maxValueWei: 1000000n</code>
                <span className="status blocked">Blocked</span>
              </div>
              <div>
                <CircleHelp size={17} />
                <code>requiredInformation: [&quot;fee&quot;]</code>
                <span className="status unknown">Unknown</span>
              </div>
              <p>
                Required blocked findings block. Required unknowns prevent a
                passing decision. No applicable checks means not assessed.
              </p>
            </div>
          </section>

          <section className="section intent-section" data-reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">04 / EXPECTATION MEETS REALITY</span>
                <h2>Check the details you meant to send.</h2>
              </div>
              <Link className="text-link" href="/docs/transaction-intent">
                Transaction intent <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="intent-table">
              <div className="intent-table-header">
                <span>ETHEREUM / ILLUSTRATIVE</span>
                <span>EXPECTED</span>
                <span>INSPECTED</span>
              </div>
              <div>
                <span>Chain ID</span>
                <code>1</code>
                <code className="match">1 ✓</code>
              </div>
              <div>
                <span>Recipient</span>
                <code>0x1111…1111</code>
                <code className="match">0x1111…1111 ✓</code>
              </div>
              <div className="mismatch">
                <span>Value (wei)</span>
                <code>1,000,000</code>
                <code>2,000,000 ×</code>
              </div>
            </div>
            <p className="small muted">
              A mismatch becomes a finding. Use <code>withIntent</code> to
              include it in the final application decision. Bitcoin output
              matching includes counts and requires explicit permission for
              additional outputs.
            </p>
          </section>

          <section className="section split-section" data-reveal>
            <div>
              <span className="eyebrow">
                05 / EXACT VALUES. EXPLICIT LIMITS.
              </span>
              <h2>
                Fees, without
                <br />
                floating-point surprises.
              </h2>
              <p>
                Monetary arithmetic uses bigint. Ratios use integer
                cross-multiplication. Missing data stays unknown.
              </p>
              <Link className="text-link" href="/docs/bitcoin-fee-inspection">
                Understand fee inspection <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="fee-comparison">
              <div>
                <span>BITCOIN / EXACT FEE</span>
                <code>Σ inputs − Σ outputs</code>
                <p>
                  Needs every previous-output value. Final fee rates require
                  final transaction size.
                </p>
              </div>
              <div>
                <span>ETHEREUM / MAXIMUM EXECUTION GAS</span>
                <code>gas × maxFeePerGas</code>
                <p>
                  A ceiling for execution gas, rather than an actual fee. L2 fee
                  accounting is unsupported.
                </p>
              </div>
            </div>
          </section>

          <section
            className="section examples-section"
            id="installation"
            data-reveal
          >
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  06 / A SMALL SURFACE. A CLEAR RESULT.
                </span>
                <h2>Fits the code you already write.</h2>
              </div>
              <p>
                Install the package. Inspect locally.
                <br />
                Keep signing in your existing application.
              </p>
            </div>
            <div className="example-layout">
              <CodeExample
                panels={{
                  Ethereum: (
                    <Markdown
                      content={'```typescript\n' + ethereumCode + '\n```'}
                    />
                  ),
                  Bitcoin: (
                    <Markdown
                      content={'```typescript\n' + bitcoinCode + '\n```'}
                    />
                  ),
                  CLI: <Markdown content={'```sh\n' + cliCode + '\n```'} />,
                }}
              />
              <aside className="package-info">
                <h3>Package details</h3>
                <dl>
                  <div>
                    <dt>Package</dt>
                    <dd>txwardkit</dd>
                  </div>
                  <div>
                    <dt>Version</dt>
                    <dd>0.1.0</dd>
                  </div>
                  <div>
                    <dt>License</dt>
                    <dd>MIT</dd>
                  </div>
                  <div>
                    <dt>Language</dt>
                    <dd>TypeScript</dd>
                  </div>
                  <div>
                    <dt>Modules</dt>
                    <dd>ESM / CommonJS</dd>
                  </div>
                  <div>
                    <dt>Node.js</dt>
                    <dd>22.14+ / 24</dd>
                  </div>
                  <div>
                    <dt>Browser</dt>
                    <dd>With a bundler</dd>
                  </div>
                </dl>
                <p className="small">Built on bitcoinjs-lib, viem and Zod.</p>
                <a className="text-link" href={site.npm}>
                  Package on npm <ArrowUpRight size={14} />
                </a>
                <a className="text-link" href="https://github.com/dansonofbass">
                  Maintained by dansonofbass ↗
                </a>
                <div className="keywords">
                  <span>bitcoin</span>
                  <span>ethereum</span>
                  <span>psbt</span>
                  <span>offline</span>
                  <span>typescript</span>
                </div>
              </aside>
            </div>
          </section>

          <section className="section terminal-section" data-reveal>
            <div>
              <span className="eyebrow">
                07 / ALSO AT HOME IN YOUR TERMINAL
              </span>
              <h2>
                The same inspection.
                <br />
                One command away.
              </h2>
              <p>
                Use raw hex, PSBT files or Ethereum JSON. Read structured JSON,
                text or Markdown output, with distinct exit codes for blocked,
                unknown and invalid input.
              </p>
              <Link className="text-link" href="/docs/cli-reference">
                Read the CLI reference <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="terminal">
              <div className="mini-toolbar">
                <span>
                  <Terminal size={14} /> txwardkit — shell
                </span>
                <span>REPRESENTATIVE SESSION</span>
              </div>
              <pre>
                <span className="terminal-command">
                  <span className="muted">$</span> txwardkit inspect ethereum{' '}
                  {'\\'}
                  <br /> --file transaction.json {'\\'}
                  <br /> --policy policy.json --format json
                </span>
                <br />
                <span className="terminal-output">
                  <br />
                  <span className="muted">
                    {'// Synthetic input: value 1,000,000 wei; gas 21,000;'}
                    <br />
                    {'// gasPrice 10 wei; policy maxFee 300,000 wei.'}
                  </span>
                  <br />
                  {'{'}
                  <br />{' '}
                  <span className="match">&quot;schemaVersion&quot;</span>:
                  &quot;1&quot;,
                  <br /> <span className="match">&quot;chain&quot;</span>:
                  &quot;ethereum&quot;,
                  <br /> <span className="match">&quot;decision&quot;</span>:
                  &quot;passed&quot;,
                  <br /> <span className="muted">…</span>
                  <br />
                  {'}'}
                  <br />
                  <span className="terminal-cursor" aria-hidden="true">
                    ▌
                  </span>
                </span>
              </pre>
              <div className="terminal-caption">
                Excerpt from SDK JSON output · exit 0
              </div>
            </div>
          </section>

          <section className="section" data-reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">08 / THE PATH TO A DECISION</span>
                <h2>Three steps. No network hop.</h2>
              </div>
              <Cpu size={32} strokeWidth={1} />
            </div>
            <div className="workflow">
              {[
                [
                  '01',
                  'Supply the transaction',
                  'Provide the payload, explicit context and trusted metadata. Monetary API values are bigint; JSON uses decimal strings.',
                ],
                [
                  '02',
                  'Inspect and evaluate',
                  'Decode supported fields, apply configured policies and compare expected intent against the live report.',
                ],
                [
                  '03',
                  'Handle the decision',
                  'Use applicationDecision to reject required unknowns by default. Bind the inspected payload to the payload you sign.',
                ],
              ].map(([n, title, text]) => (
                <div key={n}>
                  <span>{n}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="playground-preview" data-reveal>
            <div>
              <span className="eyebrow">09 / TRY THE REAL SDK</span>
              <h2>
                Bring a transaction.
                <br />
                See what’s inside.
              </h2>
              <p>
                Explore synthetic Bitcoin and Ethereum transactions, change a
                policy and read the resulting findings. Inspection runs locally
                in your browser.
              </p>
              <Link href="/playground" className="button primary">
                Open the playground <ArrowRight size={17} />
              </Link>
            </div>
            <div className="preview-code" aria-hidden="true">
              <span className="mono muted">INSPECTION REPORT / JSON</span>
              <pre>
                {
                  '{\n  "chain": "ethereum",\n  "decision": "passed",\n  "fee": {\n    "status": "known",\n    "value": "210000",\n    "unit": "wei"\n  }\n}'
                }
              </pre>
              <span className="online-dot small">
                Real SDK. Local execution.
              </span>
            </div>
          </section>

          <section className="section environments" data-reveal>
            <span className="eyebrow">10 / WHERE YOU BUILD</span>
            <h2>One library. Familiar environments.</h2>
            <div>
              <article>
                <Braces />
                <h3>TypeScript & JavaScript</h3>
                <p>
                  Typed requests, normalized reports and exported declarations.
                </p>
              </article>
              <article>
                <Terminal />
                <h3>Node.js</h3>
                <p>
                  ESM and CommonJS on Node 22.14+ and 24. No provider required.
                </p>
              </article>
              <article>
                <Cpu />
                <h3>The browser</h3>
                <p>
                  Bundle the SDK into your application. No filesystem or RPC
                  dependency.
                </p>
              </article>
            </div>
          </section>

          <section className="section security-section" data-reveal>
            <ShieldCheck size={34} strokeWidth={1.2} />
            <div>
              <span className="eyebrow">11 / A CLEAR SECURITY BOUNDARY</span>
              <h2>Inspection is one layer.</h2>
              <p>
                TxWardKit performs static inspection and configured checks. It
                does not verify signatures, blockchain state, spendability,
                balances or execution behavior. A passing policy is only as
                meaningful as its configuration and supplied information.
              </p>
              <p className="small">
                Version 0.1.0 is experimental and has not received an
                independent security audit. Protect reports, authenticate
                metadata and handle unknown results explicitly.
              </p>
              <Link className="text-link" href="/docs/security-model">
                Read the security model <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>

          <section className="section" data-reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  12 / FROM FIRST INSPECTION TO INTEGRATION
                </span>
                <h2>Your next step, documented.</h2>
              </div>
              <Link href="/docs/introduction" className="text-link">
                All documentation <ArrowRight size={16} />
              </Link>
            </div>
            <div className="doc-links">
              {[
                [
                  'Quick start',
                  'Your first inspection in a few lines.',
                  'quick-start',
                ],
                [
                  'Protocol guides',
                  'Supported Bitcoin and Ethereum payloads.',
                  'core-concepts',
                ],
                [
                  'Policy reference',
                  'Configure the checks your app needs.',
                  'policy-engine',
                ],
                [
                  'API reference',
                  'Exports, request types and report shapes.',
                  'api-reference',
                ],
              ].map(([title, text, slug]) => (
                <Link key={slug} href={`/docs/${slug}`}>
                  <h3>
                    {title}
                    <ArrowUpRight size={18} />
                  </h3>
                  <p>{text}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="section contribution" data-reveal>
            <GitBranch size={30} />
            <div>
              <span className="eyebrow">OPEN SOURCE / MIT LICENSED</span>
              <h2>Built in the open.</h2>
              <p>
                Read the implementation. Report a reproducible issue. Help
                improve the documentation. Contributions start with a clear
                understanding of the inspection boundary.
              </p>
            </div>
            <Link className="button secondary" href="/docs/contributing">
              Contribute on GitHub <ArrowUpRight size={16} />
            </Link>
          </section>
          <section className="final-cta">
            <span className="eyebrow">BEFORE THE NEXT SIGNATURE</span>
            <h2>
              Know what you’re
              <br />
              about to authorize.
            </h2>
            <Link className="button primary" href="/docs/quick-start">
              Start inspecting <ArrowRight size={17} />
            </Link>
            <span className="mono small muted">npm install txwardkit</span>
          </section>
        </div>
      </Motion>
    </main>
  );
}
