'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Brand } from './brand';
import { site } from '@/lib/site';
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const links = [
    ['Documentation', '/docs/introduction'],
    ['API reference', '/docs/api-reference'],
    ['Playground', '/playground'],
    ['Changelog', '/docs/changelog'],
  ];
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          prefetch={false}
          href="/"
          aria-label="TxWardKit home"
          onClick={() => setOpen(false)}
        >
          <Brand />
        </Link>
        <button
          className="menu-button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={open ? 'main-nav open' : 'main-nav'}
        >
          {links.map(([label, href]) => (
            <Link
              prefetch={false}
              key={href}
              href={href}
              aria-current={path === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a href={site.npm}>
            npm <ArrowUpRight size={13} />
          </a>
          <a className="nav-github" href={site.sdk}>
            GitHub <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}
