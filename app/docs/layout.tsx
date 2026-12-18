import { DocsNav } from '@/components/docs-nav';
import { searchIndex } from '@/lib/doc-content';
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="docs-layout">
      <DocsNav index={searchIndex()} />
      {children}
    </div>
  );
}
