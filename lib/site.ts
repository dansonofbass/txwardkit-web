export const site = {
  name: 'TxWardKit',
  version: '0.1.0',
  sdk: 'https://github.com/TxWardKit/txwardkit',
  repo: 'https://github.com/dansonofbass/txwardkit-web',
  npm: 'https://www.npmjs.com/package/txwardkit',
  revision: 'd3368d362180a454d310b938788d2fee9ca1cf54',
  description:
    'Offline transaction inspection and configurable policy enforcement for Bitcoin and Ethereum.',
};
export function siteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  return value ? new URL(value) : undefined;
}
