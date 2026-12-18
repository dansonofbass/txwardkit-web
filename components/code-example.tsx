'use client';
import { useState } from 'react';
import { CopyButton } from './copy-button';
import { ethereumCode, bitcoinCode, cliCode } from '@/lib/examples';
import { Markdown } from './markdown';
const examples = { Ethereum: ethereumCode, Bitcoin: bitcoinCode, CLI: cliCode };
export function CodeExample() {
  const [active, setActive] = useState<keyof typeof examples>('Ethereum');
  return (
    <div className="code-example">
      <div className="code-toolbar">
        <div role="tablist" aria-label="Code examples">
          {Object.keys(examples).map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={active === key}
              aria-controls="example-panel"
              id={`tab-${key}`}
              onClick={() => setActive(key as keyof typeof examples)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  const keys = Object.keys(examples);
                  const next =
                    keys[
                      (keys.indexOf(active) +
                        (e.key === 'ArrowRight' ? 1 : 2)) %
                        3
                    ];
                  setActive(next as keyof typeof examples);
                  document.getElementById(`tab-${next}`)?.focus();
                }
              }}
              tabIndex={active === key ? 0 : -1}
            >
              {key}
            </button>
          ))}
        </div>
        <CopyButton text={examples[active]} label="Copy example" />
      </div>
      <div role="tabpanel" id="example-panel" aria-labelledby={`tab-${active}`}>
        <Markdown
          content={
            '```' +
            (active === 'CLI' ? 'sh' : 'typescript') +
            '\n' +
            examples[active] +
            '\n```'
          }
        />
      </div>
    </div>
  );
}
