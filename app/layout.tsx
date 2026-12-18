import type { Metadata } from 'next';
import '@fontsource/ubuntu/400.css';
import '@fontsource/ubuntu/500.css';
import '@fontsource/ubuntu/700.css';
import '@fontsource/ubuntu-mono/400.css';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { site, siteUrl } from '@/lib/site';
export const metadata: Metadata = {
  metadataBase: siteUrl() ?? new URL('http://localhost:3000'),
  title: {
    default: 'TxWardKit — Inspect before you sign.',
    template: '%s | TxWardKit',
  },
  description: site.description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'TxWardKit — Inspect before you sign.',
    description: site.description,
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/symbol.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
