'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
export function CopyButton({
  text,
  label = 'Copy',
}: {
  text: string;
  label?: string;
}) {
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
      setTimeout(() => setStatus(''), 2000);
    } catch {
      setStatus('Copy unavailable');
    }
  }
  return (
    <button
      type="button"
      className="copy-button"
      onClick={copy}
      aria-label={label}
    >
      <span aria-live="polite">{status || label}</span>
      {status === 'Copied' ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}
