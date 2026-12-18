import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { CopyButton } from './copy-button';
import { Children, isValidElement } from 'react';
export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}
function plain(children: React.ReactNode): string {
  return Children.toArray(children)
    .map((c) =>
      typeof c === 'string' || typeof c === 'number'
        ? String(c)
        : isValidElement<{ children?: React.ReactNode }>(c)
          ? plain(c.props.children)
          : '',
    )
    .join('');
}
export function Markdown({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={{
        h1: ({ children }) => <h1>{children}</h1>,
        h2: ({ children }) => {
          const id = headingId(plain(children));
          return (
            <h2 id={id}>
              <a href={`#${id}`}>
                {children}
                <span className="heading-hash" aria-hidden="true">
                  {' '}
                  #
                </span>
              </a>
            </h2>
          );
        },
        h3: ({ children }) => {
          const id = headingId(plain(children));
          return (
            <h3 id={id}>
              <a href={`#${id}`}>{children}</a>
            </h3>
          );
        },
        pre: ({ children }) => (
          <div className="code-block">
            <CopyButton
              text={plain(children).replace(/\n$/, '')}
              label="Copy code"
            />
            <pre tabIndex={0}>{children}</pre>
          </div>
        ),
        table: ({ children }) => (
          <div className="table-scroll">
            <table>{children}</table>
          </div>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
