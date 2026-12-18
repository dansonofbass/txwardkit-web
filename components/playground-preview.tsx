'use client';
import { useState } from 'react';
export function PlaygroundPreview() {
  const [output, setOutput] = useState(
    '// Synthetic native Ethereum transfer\n// value: 1,000,000 wei\n// gas: 21,000 at 10 wei\n\n// Choose a fee limit to inspect.',
  );
  const [busy, setBusy] = useState(false);
  const [decision, setDecision] = useState('Ready for local inspection');
  async function inspect(maxFee: string) {
    setBusy(true);
    try {
      const { inspectInput, samples } = await import('@/lib/playground');
      const result = inspectInput(
        'ethereum',
        samples.ethereum.passed.transaction,
        JSON.stringify({ maxFee }),
        '',
      );
      const { chain, decision, fee } = JSON.parse(result.json);
      setOutput(JSON.stringify({ chain, decision, fee }, null, 2));
      setDecision(`SDK result: ${decision}`);
    } catch (error) {
      setDecision(
        error instanceof Error ? error.message : 'Inspection failed.',
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="preview-code">
      <span className="mono muted">INSPECTION REPORT / REAL SDK</span>
      <div className="preview-actions">
        <button disabled={busy} onClick={() => inspect('300000')}>
          Fee ≤ 300,000 wei
        </button>
        <button disabled={busy} onClick={() => inspect('100000')}>
          Fee ≤ 100,000 wei
        </button>
      </div>
      <pre tabIndex={0}>{output}</pre>
      <span className="online-dot small" aria-live="polite">
        {busy ? 'Inspecting locally…' : decision}
      </span>
    </div>
  );
}
