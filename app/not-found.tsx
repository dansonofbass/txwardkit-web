import Link from 'next/link';
export default function NotFound() {
  return (
    <main id="main" className="container empty-page">
      <span className="eyebrow">404 / ROUTE NOT FOUND</span>
      <h1>This path ends here.</h1>
      <p>The transaction can wait. Let’s get you back to the documentation.</p>
      <Link className="button primary" href="/docs/introduction">
        Open documentation →
      </Link>
    </main>
  );
}
