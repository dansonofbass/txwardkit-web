import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { docs } from './docs';
export function getDoc(slug: string) {
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) return undefined;
  return {
    ...doc,
    content: readFileSync(
      path.join(process.cwd(), 'content', `${doc.slug}.md`),
      'utf8',
    ),
  };
}
export function searchIndex() {
  return docs.map((doc) => ({
    ...doc,
    text: getDoc(doc.slug)!.content.replace(/[`#*|]/g, ''),
  }));
}
