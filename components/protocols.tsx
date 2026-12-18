'use client';
import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export function Protocols() {
  const [chain, setChain] = useState<'bitcoin' | 'ethereum'>('bitcoin');
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          repeat: -1,
          repeatDelay: 4,
          paused: true,
        });
        timeline
          .fromTo(
            '.utxo-row i',
            { opacity: 0.3, x: -4 },
            { opacity: 1, x: 4, duration: 1, stagger: 0.2 },
          )
          .fromTo(
            '.field-lines b, .fee-line b',
            { color: '#c1cec5' },
            { color: '#00e89d', duration: 0.7, stagger: 0.15 },
          );
        ScrollTrigger.create({
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            if (self.isActive) timeline.play();
            else timeline.pause();
          },
        });
        return () => timeline.kill();
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [chain], revertOnUpdate: true },
  );
  return (
    <section className="section protocol-section" id="protocols" ref={ref}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            02 / TWO CHAINS. ONE INSPECTION LAYER.
          </span>
          <h2>Native to your protocol.</h2>
        </div>
        <div className="segmented" role="group" aria-label="Protocol">
          <button
            aria-pressed={chain === 'bitcoin'}
            onClick={() => setChain('bitcoin')}
          >
            ₿ Bitcoin
          </button>
          <button
            aria-pressed={chain === 'ethereum'}
            onClick={() => setChain('ethereum')}
          >
            Ξ Ethereum
          </button>
        </div>
      </div>
      <div className="protocol-content" key={chain}>
        <div>
          <span className="protocol-symbol">
            {chain === 'bitcoin' ? '₿' : 'Ξ'}
          </span>
          <h3>
            {chain === 'bitcoin'
              ? 'Every input. Every output.'
              : 'Understand what you’re authorizing.'}
          </h3>
          <p>
            {chain === 'bitcoin'
              ? 'Inspect raw transactions and PSBT v0. Trace UTXO references, classify scripts, check sequence signaling and make every output explicit.'
              : 'Inspect structured requests and serialized legacy, EIP-2930 and EIP-1559 transactions. Read the destination, native value, chain ID and calldata before signing.'}
          </p>
          <ul className="check-list">
            {(chain === 'bitcoin'
              ? [
                  'Raw hex + PSBT v0 hex / Base64',
                  'Explicit mainnet, testnet and regtest context',
                  'P2PKH, P2SH, SegWit, Taproot and OP_RETURN',
                  'Exact fees when every input value is known',
                ]
              : [
                  'Chain ID, recipient, nonce and native value',
                  'Gas price and EIP-1559 fee parameters',
                  'ERC-20 transfer, approve and transferFrom',
                  'Optional trusted ABI for additional calldata',
                ]
            ).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Link className="text-link" href={`/docs/${chain}-overview`}>
            Explore {chain === 'bitcoin' ? 'Bitcoin' : 'Ethereum'} inspection{' '}
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <div
          className="protocol-diagram"
          aria-label={
            chain === 'bitcoin'
              ? 'Illustrative UTXO flow'
              : 'Illustrative Ethereum fields'
          }
        >
          <div className="mini-toolbar">
            <span>
              {chain === 'bitcoin'
                ? 'TRANSACTION GRAPH'
                : 'TRANSACTION ENVELOPE'}
            </span>
            <span>STATIC INSPECTION</span>
          </div>
          {chain === 'bitcoin' ? (
            <>
              <div className="utxo-row">
                <span>
                  UTXO
                  <br />
                  <b>10,000 sat</b>
                </span>
                <i>→</i>
                <span className="highlight-node">INSPECT</span>
                <i>→</i>
                <span>
                  OUTPUTS
                  <br />
                  <b>8,000 + 1,000 sat</b>
                </span>
              </div>
              <div className="fee-line">
                <span>Input − output</span>
                <b>1,000 sat fee</b>
              </div>
              <div className="diagram-notice">
                Illustrative intent: 8,000 sat to a recipient, 1,000 sat to an
                explicitly authorized change output. Change is never inferred.
              </div>
              <div className="field-lines">
                <span>
                  PSBT version <b>0</b>
                </span>
                <span>
                  Script classification <b>P2WPKH</b>
                </span>
                <span>
                  UTXO provenance <b>Caller supplied</b>
                </span>
                <span>
                  Signature verification <b>Outside scope</b>
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="field-lines">
                <span>
                  chainId <b>1</b>
                </span>
                <span>
                  to <b>0x1111…1111</b>
                </span>
                <span>
                  value <b>1,000,000 wei</b>
                </span>
                <span>
                  gas <b>21,000</b>
                </span>
                <span>
                  gasPrice <b>10 wei</b>
                </span>
                <span>
                  data <b>0x</b>
                </span>
                <span>
                  ERC-20 selectors <b>transfer / approve</b>
                </span>
              </div>
              <div className="fee-line">
                <span>Maximum gas cost</span>
                <b>210,000 wei</b>
              </div>
              <div className="diagram-notice">
                A decoded sender or selector does not verify identity or
                contract behavior.
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
