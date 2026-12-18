import Link from 'next/link';
import { Brand } from './brand';
import { site } from '@/lib/site';
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link prefetch={false} href="/" aria-label="TxWardKit home">
            <Brand />
          </Link>
          <p>
            Inspect before you sign.
            <br />
            An offline inspection layer for your application.
          </p>
          <span className="mono small">BITCOIN / ETHEREUM / OPEN SOURCE</span>
        </div>
        <div>
          <h3>Build</h3>
          <Link prefetch={false} href="/docs/introduction">
            Documentation
          </Link>
          <Link prefetch={false} href="/docs/bitcoin-overview">
            Bitcoin
          </Link>
          <Link prefetch={false} href="/docs/ethereum-overview">
            Ethereum
          </Link>
          <Link prefetch={false} href="/docs/api-reference">
            API reference
          </Link>
          <Link prefetch={false} href="/docs/cli-reference">
            CLI reference
          </Link>
        </div>
        <div>
          <h3>Explore</h3>
          <Link prefetch={false} href="/playground">
            Playground
          </Link>
          <Link prefetch={false} href="/docs/security-model">
            Security model
          </Link>
          <Link prefetch={false} href="/docs/known-limitations">
            Limitations
          </Link>
          <Link prefetch={false} href="/docs/changelog">
            Changelog
          </Link>
        </div>
        <div>
          <h3>Open source</h3>
          <a href={site.sdk}>GitHub</a>
          <a href={site.npm}>npm · v0.1.0</a>
          <Link prefetch={false} href="/docs/contributing">
            Contributing
          </Link>
          <Link prefetch={false} href="/docs/license">
            MIT license
          </Link>
          <a href="https://github.com/dansonofbass">dansonofbass ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 TxWardKit contributors</span>
        <span>Experimental · Independently unaudited</span>
        <span className="online-dot">Runs locally. Stays local.</span>
      </div>
    </footer>
  );
}
