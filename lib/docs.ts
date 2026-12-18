// Content is derived from the pinned SDK; see README for the update procedure.
export const docs = [
  {
    slug: 'introduction',
    title: 'Introduction',
    group: 'Getting started',
  },
  {
    slug: 'installation',
    title: 'Installation',
    group: 'Getting started',
  },
  {
    slug: 'quick-start',
    title: 'Quick Start',
    group: 'Getting started',
  },
  {
    slug: 'core-concepts',
    title: 'Core Concepts',
    group: 'Getting started',
  },
  {
    slug: 'bitcoin-overview',
    title: 'Bitcoin Overview',
    group: 'Bitcoin',
  },
  {
    slug: 'raw-bitcoin-transactions',
    title: 'Raw Bitcoin Transactions',
    group: 'Bitcoin',
  },
  {
    slug: 'psbt-inspection',
    title: 'PSBT Inspection',
    group: 'Bitcoin',
  },
  {
    slug: 'bitcoin-fee-inspection',
    title: 'Bitcoin Fee Inspection',
    group: 'Bitcoin',
  },
  {
    slug: 'ethereum-overview',
    title: 'Ethereum Overview',
    group: 'Ethereum',
  },
  {
    slug: 'ethereum-transaction-inspection',
    title: 'Ethereum Transaction Inspection',
    group: 'Ethereum',
  },
  {
    slug: 'erc-20-inspection',
    title: 'ERC-20 Inspection',
    group: 'Ethereum',
  },
  {
    slug: 'ethereum-fee-inspection',
    title: 'Ethereum Fee Inspection',
    group: 'Ethereum',
  },
  {
    slug: 'policy-engine',
    title: 'Policy Engine',
    group: 'Policies & reports',
  },
  {
    slug: 'custom-policies',
    title: 'Custom Policies',
    group: 'Policies & reports',
  },
  {
    slug: 'transaction-intent',
    title: 'Transaction Intent',
    group: 'Policies & reports',
  },
  {
    slug: 'inspection-reports',
    title: 'Inspection Reports',
    group: 'Policies & reports',
  },
  {
    slug: 'error-handling',
    title: 'Error Handling',
    group: 'Policies & reports',
  },
  {
    slug: 'cli-reference',
    title: 'CLI Reference',
    group: 'Integration',
  },
  {
    slug: 'api-reference',
    title: 'API Reference',
    group: 'Integration',
  },
  {
    slug: 'typescript-types',
    title: 'TypeScript Types',
    group: 'Integration',
  },
  {
    slug: 'browser-usage',
    title: 'Browser Usage',
    group: 'Integration',
  },
  {
    slug: 'nodejs-usage',
    title: 'Node.js Usage',
    group: 'Integration',
  },
  {
    slug: 'security-model',
    title: 'Security Model',
    group: 'Project',
  },
  {
    slug: 'known-limitations',
    title: 'Known Limitations',
    group: 'Project',
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    group: 'Project',
  },
  {
    slug: 'contributing',
    title: 'Contributing',
    group: 'Project',
  },
  {
    slug: 'changelog',
    title: 'Changelog',
    group: 'Project',
  },
  {
    slug: 'license',
    title: 'License',
    group: 'Project',
  },
] as const;
export type DocSlug = (typeof docs)[number]['slug'];
