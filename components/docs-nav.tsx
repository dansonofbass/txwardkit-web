'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { Search, List, X, ArrowUpRight } from 'lucide-react';
import { docs } from '@/lib/docs';
import { site } from '@/lib/site';
type SearchPage = { slug: string; title: string; group: string; text: string };
export function DocsNav({ index }: { index: SearchPage[] }) {
  const path = usePathname();
  const [query, setQuery] = useState('');
  const [mobile, setMobile] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setMobile(true);
        setTimeout(() => input.current?.focus(), 0);
      }
      if (e.key === 'Escape') {
        setQuery('');
        setMobile(false);
      }
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);
  const groups = [...new Set(docs.map((d) => d.group))];
  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? index.filter(
        (d) =>
          d.title.toLowerCase().includes(normalized) ||
          d.text.toLowerCase().includes(normalized),
      )
    : [];
  function close() {
    setQuery('');
    setMobile(false);
  }
  return (
    <>
      <button
        className="docs-mobile-toggle"
        onClick={() => setMobile(!mobile)}
        aria-expanded={mobile}
        aria-controls="docs-sidebar"
      >
        {mobile ? <X size={16} /> : <List size={16} />} Documentation menu
      </button>
      <aside
        id="docs-sidebar"
        className={`docs-sidebar ${mobile ? 'expanded' : ''}`}
      >
        <div className="docs-version">
          <span>DOCUMENTATION</span>
          <code>v{site.version}</code>
        </div>
        <label className="search-input">
          <Search size={15} />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation…"
            aria-label="Search documentation"
            autoComplete="off"
          />
          <kbd>⌘ K</kbd>
        </label>
        {normalized ? (
          <div className="search-results">
            <p className="small muted" role="status">
              {matches.length} {matches.length === 1 ? 'result' : 'results'}
            </p>
            {matches.map((d) => {
              const pos = d.text.toLowerCase().indexOf(normalized);
              return (
                <Link key={d.slug} href={`/docs/${d.slug}`} onClick={close}>
                  <strong>{d.title}</strong>
                  <span>
                    {d.text
                      .slice(Math.max(0, pos - 30), Math.max(0, pos - 30) + 130)
                      .replace(/\n/g, ' ')}
                    …
                  </span>
                </Link>
              );
            })}
            {!matches.length && (
              <p className="small">Try “fee”, “PSBT” or “intent”.</p>
            )}
          </div>
        ) : (
          <nav aria-label="Documentation">
            {groups.map((group) => (
              <div className="docs-nav-group" key={group}>
                <h2>{group}</h2>
                {docs
                  .filter((d) => d.group === group)
                  .map((d) => (
                    <Link
                      href={`/docs/${d.slug}`}
                      aria-current={
                        path === `/docs/${d.slug}` ? 'page' : undefined
                      }
                      key={d.slug}
                      onClick={close}
                    >
                      {d.title}
                    </Link>
                  ))}
              </div>
            ))}
          </nav>
        )}
        <a href={site.sdk} className="sidebar-source">
          SDK source <ArrowUpRight size={14} />
        </a>
      </aside>
    </>
  );
}
