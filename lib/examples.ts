export const recipient = '0x1111111111111111111111111111111111111111';
export const ethereumCode = `import {
  inspectEthereum,
  applicationDecision,
  serializeReport,
} from 'txwardkit';

const report = inspectEthereum({
  transaction: {
    chainId: 1,
    to: '${recipient}',
    value: 1_000_000_000_000_000_000n,
    gas: 21_000n,
    maxFeePerGas: 30_000_000_000n,
  },
  policy: {
    allowedChainIds: [1],
    maxFeeRatioBps: 200,
  },
});

applicationDecision(report); // 'accept'
serializeReport(report);    // exact decimal JSON`;
export const bitcoinCode = `import { inspectBitcoin } from 'txwardkit';

// Synthetic unsigned transaction. No previous outputs.
const data = '0100000001' + '11'.repeat(32) +
  '0000000000ffffffff010100000000000000015100000000';

const report = inspectBitcoin({
  format: 'raw',
  data,
  network: 'mainnet',
  policy: { maxFeeSats: 10_000n },
});

report.decision; // 'unknown': input values are missing`;
export const cliCode = `# Inspect a Bitcoin PSBT
txwardkit inspect bitcoin \\
  --psbt-file transaction.psbt --network mainnet

# Inspect an Ethereum transaction with your policy
txwardkit inspect ethereum \\
  --file transaction.json --policy policy.json --format json`;
