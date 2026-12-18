import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { docs } from '@/lib/docs';
import { getDoc } from '@/lib/doc-content';
import { Markdown, headingId } from '@/components/markdown';
import { siteUrl, site } from '@/lib/site';
export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = getDoc(slug);
  const description =
    d?.content.split('\n').find((line, i) => i > 0 && line.trim()) ||
    site.description;
  return {
    title: d?.title,
    description,
    alternates: {
      canonical: siteUrl()
        ? new URL(`/docs/${slug}`, siteUrl()).href
        : undefined,
    },
    openGraph: {
      title: d?.title,
      description,
      url: siteUrl() ? new URL(`/docs/${slug}`, siteUrl()).href : undefined,
    },
  };
}
export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = getDoc(slug);
  if (!d) notFound();
  const i = docs.findIndex((p) => p.slug === slug);
  const prev = docs[i - 1];
  const next = docs[i + 1];
  const headings = [...d.content.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  return (
    <>
      <main id="main" className="doc-main">
        <div className="breadcrumbs">
          <Link href="/docs/introduction">Docs</Link>
          <ChevronRight size={12} />
          <span>{d.group}</span>
          <ChevronRight size={12} />
          <span>{d.title}</span>
        </div>
        <div className="doc-prose">
          <Markdown content={d.content} />
        </div>
        <div className="doc-source">
          <span>SDK v{site.version} · Pinned source</span>
          <a href={`${site.repo}/blob/main/content/${slug}.md`}>
            Edit this page <ArrowUpRight size={13} />
          </a>
        </div>
        <nav className="doc-pagination" aria-label="Previous and next page">
          {prev ? (
            <Link href={`/docs/${prev.slug}`}>
              <span>
                <ArrowLeft size={14} /> Previous
              </span>
              <strong>{prev.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/docs/${next.slug}`}>
              <span>
                Next <ArrowRight size={14} />
              </span>
              <strong>{next.title}</strong>
            </Link>
          )}
        </nav>
      </main>
      <aside className="doc-toc">
        <span className="eyebrow">ON THIS PAGE</span>
        <nav aria-label="Table of contents">
          {headings.map((h, j) => (
            <a key={`${h}-${j}`} href={`#${headingId(h)}`}>
              {h}
            </a>
          ))}
        </nav>
        <div className="toc-help">
          <span>Inspect it yourself.</span>
          <p>Try a synthetic transaction in your browser.</p>
          <Link href="/playground">Open playground ↗</Link>
        </div>
      </aside>
    </>
  );
}
