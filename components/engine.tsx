'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Symbol } from './brand';
gsap.registerPlugin(useGSAP, ScrollTrigger);
export function Engine() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
        timeline
          .fromTo(
            '.packet',
            { strokeDashoffset: 420 },
            { strokeDashoffset: 0, duration: 2.8, stagger: 0.35, ease: 'none' },
          )
          .fromTo(
            '.engine-scan',
            { y: -20, opacity: 0 },
            { y: 82, opacity: 0.8, duration: 1.2 },
            1,
          )
          .fromTo(
            '.report-line',
            { opacity: 0.3 },
            { opacity: 1, stagger: 0.2, duration: 0.4 },
            2.1,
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
    { scope: ref },
  );
  return (
    <div className="engine-visual" ref={ref}>
      <div className="diagram-label">
        <span className="online-dot">LOCAL INSPECTION ENGINE</span>
        <span>ILLUSTRATIVE FLOW / 01</span>
      </div>
      <svg
        viewBox="0 0 620 350"
        role="img"
        aria-label="Bitcoin and Ethereum transactions flow through decoding, policies and intent checks into a structured report."
      >
        <defs>
          <pattern
            id="dots"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r=".6" fill="#26352e" />
          </pattern>
        </defs>
        <rect width="620" height="350" fill="url(#dots)" />
        <g fill="none" stroke="#294237" strokeWidth="1">
          <path d="M100 105H175L235 175H290M100 245H175L235 175" />
          <path d="M357 175H405L445 115H555M405 175L445 245H555" />
          <path d="M405 175H555" />
        </g>
        <g
          className="packet"
          fill="none"
          stroke="#00E89D"
          strokeWidth="2"
          strokeDasharray="18 420"
        >
          <path d="M100 105H175L235 175H290" />
          <path d="M100 245H175L235 175H290" />
          <path d="M357 175H405L445 115H555" />
        </g>
        <g fill="#0a0f14" stroke="#304138">
          <rect x="33" y="77" width="105" height="57" rx="3" />
          <rect x="33" y="217" width="105" height="57" rx="3" />
          <rect x="257" y="115" width="109" height="120" rx="3" />
          <rect x="445" y="95" width="133" height="41" rx="3" />
          <rect x="445" y="155" width="133" height="41" rx="3" />
          <rect x="445" y="225" width="133" height="41" rx="3" />
        </g>
        <g fontFamily="Ubuntu Mono, monospace" fontSize="12">
          <text x="47" y="111" fill="#f8fafc">
            ₿ BITCOIN
          </text>
          <text x="47" y="251" fill="#f8fafc">
            Ξ ETHEREUM
          </text>
          <text x="48" y="151" fill="#87998e" fontSize="10">
            RAW / PSBT
          </text>
          <text x="47" y="292" fill="#87998e" fontSize="10">
            REQUEST / HEX
          </text>
          <text x="277" y="220" fill="#c3d1c9" fontSize="10">
            TxWardKit
          </text>
          <text className="report-line" x="458" y="120" fill="#00e89d">
            ✓ PASSED
          </text>
          <text className="report-line" x="458" y="180" fill="#f2a2a2">
            × BLOCKED
          </text>
          <text className="report-line" x="458" y="250" fill="#eac27c">
            ? UNKNOWN
          </text>
          <text x="266" y="269" fill="#87998e" fontSize="10">
            DECODE · EVALUATE
          </text>
          <text x="275" y="284" fill="#87998e" fontSize="10">
            COMPARE INTENT
          </text>
          <text x="459" y="294" fill="#87998e" fontSize="10">
            STRUCTURED REPORT
          </text>
        </g>
        <rect
          className="engine-scan"
          x="262"
          y="124"
          width="98"
          height="2"
          fill="#00e89d"
          opacity=".3"
        />
      </svg>
      <div className="engine-logo">
        <Symbol />
      </div>
      <div className="diagram-bottom">
        <span>TRANSACTION IN</span>
        <span>NO RPC REQUIRED</span>
        <span>FINDINGS OUT</span>
      </div>
    </div>
  );
}
