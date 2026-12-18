'use client';
import { useState } from 'react';
import {
  Play,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Download,
  ChevronDown,
} from 'lucide-react';
import { samples, MAX_INPUT, type Chain, inspectInput } from '@/lib/playground';
import { CopyButton } from './copy-button';
type Result = ReturnType<typeof inspectInput>;
export function Playground() {
  const initial = samples.ethereum.passed;
  const [chain, setChain] = useState<Chain>('ethereum');
  const [sample, setSample] = useState('passed');
  const [transaction, setTransaction] = useState(initial.transaction);
  const [policy, setPolicy] = useState(initial.policy);
  const [intent, setIntent] = useState(initial.intent);
  const [result, setResult] = useState<Result>();
  const [error, setError] = useState('');
  const [view, setView] = useState<'report' | 'json'>('report');
  const [busy, setBusy] = useState(false);
  const [stale, setStale] = useState(false);
  function load(nextChain: Chain, key: string) {
    const fixtures = samples[nextChain];
    const fixture = fixtures[key as keyof typeof fixtures];
    setChain(nextChain);
    setSample(key);
    setTransaction(fixture.transaction);
    setPolicy(fixture.policy);
    setIntent(fixture.intent);
    setResult(undefined);
    setError('');
    setStale(false);
  }
  async function inspect() {
    setBusy(true);
    setError('');
    setResult(undefined);
    await new Promise((resolve) => setTimeout(resolve, 20));
    try {
      setResult(inspectInput(chain, transaction, policy, intent));
      setStale(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Inspection failed.');
    } finally {
      setBusy(false);
    }
  }
  function download() {
    if (!result) return;
    const url = URL.createObjectURL(
      new Blob([result.json], { type: 'application/json' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'txwardkit-report.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function update(setter: (v: string) => void, value: string) {
    setter(value);
    setStale(true);
    setError('');
  }
  return (
    <div className="playground-app">
      <div className="playground-toolbar">
        <div className="segmented" role="group" aria-label="Blockchain">
          <button
            aria-pressed={chain === 'bitcoin'}
            onClick={() => load('bitcoin', 'unknown')}
          >
            ₿ Bitcoin
          </button>
          <button
            aria-pressed={chain === 'ethereum'}
            onClick={() => load('ethereum', 'passed')}
          >
            Ξ Ethereum
          </button>
        </div>
        <label className="sample-select">
          <span>Sample</span>
          <select
            value={sample}
            onChange={(e) => load(chain, e.target.value)}
            aria-label="Sample transaction"
          >
            {Object.entries(samples[chain]).map(([key, s]) => (
              <option value={key} key={key}>
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
        <button
          className="button small-button secondary"
          onClick={() => load(chain, sample)}
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
      <div className="playground-grid">
        <div className="editors">
          <div className="editor-header">
            <span>01 / INPUT</span>
            <span>JSON · DECIMAL MONETARY STRINGS</span>
          </div>
          <label htmlFor="transaction-editor">
            {chain === 'bitcoin' ? 'Bitcoin request' : 'Ethereum transaction'}
          </label>
          <p className="editor-hint">
            {chain === 'bitcoin'
              ? 'Set format to raw or psbt, provide data and an explicit network. Optional prevouts supply caller metadata.'
              : 'Enter a structured transaction object or a quoted serialized hex string. Use decimal strings for monetary fields.'}
          </p>
          <textarea
            id="transaction-editor"
            spellCheck={false}
            maxLength={MAX_INPUT}
            value={transaction}
            onChange={(e) => update(setTransaction, e.target.value)}
            rows={13}
          />
          <div className="editor-label">
            <label htmlFor="policy-editor">Policy configuration</label>
            <span>STRICT SCHEMA</span>
          </div>
          <textarea
            id="policy-editor"
            spellCheck={false}
            maxLength={MAX_INPUT}
            value={policy}
            onChange={(e) => update(setPolicy, e.target.value)}
            rows={6}
          />
          <details
            className="intent-editor"
            open={intent.trim() ? true : undefined}
          >
            <summary>
              Transaction intent <span>Optional</span>
            </summary>
            <label className="sr-only" htmlFor="intent-editor">
              Transaction intent JSON
            </label>
            <textarea
              id="intent-editor"
              spellCheck={false}
              maxLength={MAX_INPUT}
              placeholder={'{"chain": "' + chain + '", …}'}
              value={intent}
              onChange={(e) => update(setIntent, e.target.value)}
              rows={7}
            />
            <p className="editor-hint">
              Leave empty to skip intent. Calldata defaults to empty; Bitcoin
              extra outputs require explicit permission.
            </p>
          </details>
          <div className="inspect-actions">
            <button
              className="button primary"
              onClick={inspect}
              disabled={busy}
            >
              <Play size={15} />
              {busy ? 'Inspecting…' : 'Inspect transaction'}
            </button>
            <span className="small muted">SDK v0.1.0 · Local execution</span>
          </div>
        </div>
        <section
          className="report-panel"
          aria-label="Inspection output"
          aria-live="polite"
          aria-busy={busy}
        >
          <div className="editor-header">
            <span>02 / OUTPUT</span>
            <div className="output-toggle">
              <button
                aria-pressed={view === 'report'}
                onClick={() => setView('report')}
              >
                Report
              </button>
              <button
                aria-pressed={view === 'json'}
                onClick={() => setView('json')}
              >
                JSON
              </button>
            </div>
          </div>
          {error ? (
            <div className="inspection-error" role="alert">
              <AlertTriangle />
              <h2>Input could not be inspected.</h2>
              <p>{error}</p>
              <p>Correct the input or reset a sample, then inspect again.</p>
            </div>
          ) : result ? (
            <>
              <div className="result-heading">
                <span className={`status ${result.report.decision}`}>
                  {result.report.decision.replace('_', ' ')}
                </span>
                <span className="mono small">
                  Application: {result.application}
                </span>
              </div>
              {stale && (
                <p className="stale-notice">
                  Input changed. Inspect again to update this report.
                </p>
              )}
              <div className="result-actions">
                <CopyButton text={result.json} label="Copy result" />
                <button onClick={download}>
                  <Download size={13} /> Download JSON
                </button>
              </div>
              {view === 'json' ? (
                <pre className="json-output" tabIndex={0}>
                  {result.json}
                </pre>
              ) : (
                <div className="structured-result">
                  <dl>
                    <div>
                      <dt>Chain</dt>
                      <dd>{result.report.chain}</dd>
                    </div>
                    <div>
                      <dt>Input format</dt>
                      <dd>{result.report.inputFormat}</dd>
                    </div>
                    <div>
                      <dt>Fee status</dt>
                      <dd>{result.report.fee.status}</dd>
                    </div>
                    <div>
                      <dt>Fee / gas ceiling</dt>
                      <dd>
                        {result.report.fee.value?.toString() ?? 'Unknown'}{' '}
                        {result.report.fee.unit}
                      </dd>
                    </div>
                    <div>
                      <dt>Fee kind</dt>
                      <dd>{result.report.fee.kind}</dd>
                    </div>
                  </dl>
                  <h3>Findings</h3>
                  {[
                    ...result.report.policyFindings,
                    ...result.report.intentFindings,
                  ].map((f, i) => (
                    <article className="finding" key={`${f.ruleId}-${i}`}>
                      <div>
                        <span className={`status ${f.status}`}>
                          {f.status.replace('_', ' ')}
                        </span>
                        <code>{f.ruleId}</code>
                      </div>
                      <p>{f.message}</p>
                      {f.remediation && (
                        <p className="small muted">{f.remediation}</p>
                      )}
                      <span className="small muted">
                        {f.required ? 'Required' : 'Optional'} · {f.severity}
                      </span>
                    </article>
                  ))}
                  {!result.report.policyFindings.length &&
                    !result.report.intentFindings.length && (
                      <p className="small muted">
                        No policy or intent findings. No assessment was
                        performed.
                      </p>
                    )}
                  <details>
                    <summary>Normalized summary</summary>
                    <pre className="json-output">
                      {JSON.stringify(JSON.parse(result.json).summary, null, 2)}
                    </pre>
                  </details>
                  <details>
                    <summary>Assumptions & limitations</summary>
                    <ul>
                      {[
                        ...result.report.assumptions,
                        ...result.report.limitations,
                        ...result.report.missingInformation,
                      ].map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </details>
                </div>
              )}
            </>
          ) : (
            <div className="report-empty">
              <ShieldCheck size={42} strokeWidth={1} />
              <h2>Evidence before a decision.</h2>
              <p>
                Choose a synthetic sample or provide a transaction. Run
                inspection to see the SDK’s normalized report and findings.
              </p>
              <span className="mono small">NO WALLET. NO RPC. NO UPLOAD.</span>
            </div>
          )}
        </section>
      </div>
      <p className="playground-footnote">
        Synthetic fixtures have no keys or real funds. The Bitcoin OP_TRUE
        sample illustrates parser and fee behavior; it is not a wallet
        transaction template. Caller-supplied UTXO values are not externally
        verified. Passing selected checks does not establish transaction safety.
      </p>
    </div>
  );
}
