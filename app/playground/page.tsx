import Link from 'next/link';
import { Playground } from '@/components/playground';
import { siteUrl } from '@/lib/site';
export const metadata = {
  title: 'Transaction playground',
  description:
    'Inspect Bitcoin and Ethereum transactions locally in your browser with the real TxWardKit SDK.',
  alternates: {
    canonical: siteUrl() ? new URL('/playground', siteUrl()).href : undefined,
  },
};
export default function PlaygroundPage() {
  return (
    <main id="main" className="container playground-page">
      <div className="playground-page-heading">
        <div>
          <span className="eyebrow">DEVELOPER TOOLS / LOCAL INSPECTION</span>
          <h1>
            Transaction playground<span className="brand-dot">.</span>
          </h1>
          <p>
            A payload, your policy, and the evidence. Powered by the actual
            TxWardKit SDK.
          </p>
        </div>
        <Link prefetch={false} className="text-link" href="/docs/quick-start">
          Read the quick start ↗
        </Link>
      </div>
      <div className="privacy-note">
        <span className="online-dot">Runs in your browser</span>
        <span>
          Transaction inputs are not uploaded, stored or logged. Never enter
          private keys or seed phrases.
        </span>
      </div>
      <Playground />
    </main>
  );
}
