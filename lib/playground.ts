import {
  inspectBitcoin,
  inspectEthereum,
  withIntent,
  serializeReport,
  applicationDecision,
  parseJsonInput,
  type BitcoinRequest,
  type EthereumRequest,
  type Policy,
  type Intent,
} from 'txwardkit';
export type Chain = 'bitcoin' | 'ethereum';
export const MAX_INPUT = 100_000;
export const rawBitcoin =
  '0100000001' +
  '11'.repeat(32) +
  '0000000000ffffffff010100000000000000015100000000';
const recipient = '0x1111111111111111111111111111111111111111';
const json = (value: unknown) => JSON.stringify(value, null, 2);
export const samples = {
  ethereum: {
    passed: {
      label: 'Native transfer · passed',
      transaction: json({
        chainId: 1,
        to: recipient,
        value: '1000000',
        gas: '21000',
        gasPrice: '10',
      }),
      policy: json({ allowedChainIds: [1], maxFee: '300000' }),
      intent: json({
        chain: 'ethereum',
        chainId: 1,
        recipient,
        valueWei: '1000000',
      }),
    },
    blocked: {
      label: 'Value ceiling · blocked',
      transaction: json({
        chainId: 1,
        to: recipient,
        value: '1000000',
        gas: '21000',
        gasPrice: '10',
      }),
      policy: json({ maxValueWei: '100' }),
      intent: '',
    },
    unknown: {
      label: 'Missing gas · unknown',
      transaction: json({ chainId: 1, to: recipient, value: '1000000' }),
      policy: json({ requiredInformation: ['fee'] }),
      intent: '',
    },
    approval: {
      label: 'ERC-20 unlimited approval',
      transaction: json({
        chainId: 1,
        to: '0x2222222222222222222222222222222222222222',
        value: '0',
        gas: '50000',
        gasPrice: '10',
        data:
          '0x095ea7b3' + '0'.repeat(24) + recipient.slice(2) + 'f'.repeat(64),
      }),
      policy: json({ allowUnlimitedApprovals: false }),
      intent: '',
    },
  },
  bitcoin: {
    unknown: {
      label: 'Raw · missing input value',
      transaction: json({
        format: 'raw',
        data: rawBitcoin,
        network: 'mainnet',
      }),
      policy: json({ maxFeeSats: '10000' }),
      intent: '',
    },
    passed: {
      label: 'Raw · caller input value',
      transaction: json({
        format: 'raw',
        data: rawBitcoin,
        network: 'mainnet',
        prevouts: [{ txid: '11'.repeat(32), index: 0, valueSats: '10001' }],
      }),
      policy: json({ maxFeeSats: '10000' }),
      intent: json({
        chain: 'bitcoin',
        outputs: [{ script: '51', valueSats: '1' }],
      }),
    },
    blocked: {
      label: 'Raw · fee above ceiling',
      transaction: json({
        format: 'raw',
        data: rawBitcoin,
        network: 'mainnet',
        prevouts: [{ txid: '11'.repeat(32), index: 0, valueSats: '10001' }],
      }),
      policy: json({ maxFeeSats: '10' }),
      intent: '',
    },
  },
};
export function inspectInput(
  chain: Chain,
  transaction: string,
  policy: string,
  intent: string,
) {
  for (const value of [transaction, policy, intent])
    if (value.length > MAX_INPUT)
      throw new Error(
        `Each editor is limited to ${MAX_INPUT.toLocaleString()} characters.`,
      );
  const config = parseJsonInput(policy || '{}') as Policy;
  const input = parseJsonInput(transaction);
  let report;
  if (chain === 'bitcoin') {
    if (!input || typeof input !== 'object' || Array.isArray(input))
      throw new Error(
        'Bitcoin input must be a request object with format, data and network.',
      );
    if ('policy' in input)
      throw new Error('Use the policy editor for policy configuration.');
    report = inspectBitcoin({ ...(input as BitcoinRequest), policy: config });
  } else
    report = inspectEthereum({
      transaction: input as EthereumRequest['transaction'],
      policy: config,
    });
  if (intent.trim())
    report = withIntent(report, parseJsonInput(intent) as Intent);
  return {
    report,
    json: serializeReport(report),
    application: applicationDecision(report),
  };
}
