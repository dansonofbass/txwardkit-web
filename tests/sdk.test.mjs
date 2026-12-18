import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import {
  inspectEthereum,
  inspectBitcoin,
  applicationDecision,
  withIntent,
  serializeReport,
  parseJsonInput,
  TxWardKitError,
} from 'txwardkit';
import * as sdk from 'txwardkit';
import { samples, inspectInput, MAX_INPUT } from '../lib/playground.ts';
import { ethereumCode, bitcoinCode } from '../lib/examples.ts';
const to = '0x1111111111111111111111111111111111111111';
const transaction = {
  chainId: 1,
  to,
  value: 1000000n,
  gas: 21000n,
  gasPrice: 10n,
};
test('website Ethereum fixture passes, serializes exact fee and rejects changed intent', () => {
  const report = inspectEthereum({
    transaction,
    policy: { maxFee: 300000n, allowedChainIds: [1] },
  });
  assert.equal(report.decision, 'passed');
  assert.equal(applicationDecision(report), 'accept');
  assert.equal(JSON.parse(serializeReport(report)).fee.value, '210000');
  assert.equal(
    withIntent(report, { chain: 'ethereum', recipient: to, valueWei: 2n })
      .decision,
    'blocked',
  );
});
test('website missing fee fixture produces unknown, with fail-closed application decision', () => {
  const report = inspectEthereum({
    transaction: { chainId: 1, to, value: 1n },
    policy: { requiredInformation: ['fee'] },
  });
  assert.equal(report.decision, 'unknown');
  assert.equal(applicationDecision(report), 'reject');
});
test('website Bitcoin raw fixtures distinguish caller values and missing data', () => {
  const data =
    '0100000001' +
    '11'.repeat(32) +
    '0000000000ffffffff010100000000000000015100000000';
  const request = {
    format: 'raw',
    data,
    network: 'mainnet',
    policy: { maxFeeSats: 10000n },
  };
  assert.equal(inspectBitcoin(request).decision, 'unknown');
  const report = inspectBitcoin({
    ...request,
    prevouts: [{ txid: '11'.repeat(32), index: 0, valueSats: 10001n }],
  });
  assert.equal(report.decision, 'passed');
  assert.equal(report.fee.value, 10000n);
  assert.equal(
    withIntent(report, {
      chain: 'bitcoin',
      outputs: [{ script: '51', valueSats: 1n }],
    }).decision,
    'passed',
  );
  assert.equal(
    inspectBitcoin({
      ...request,
      prevouts: [{ txid: '11'.repeat(32), index: 0, valueSats: 10001n }],
      policy: { maxFeeSats: 10n },
    }).decision,
    'blocked',
  );
});
test('website ERC-20 approval fixture blocks unlimited approval', () => {
  const data = '0x095ea7b3' + '0'.repeat(24) + to.slice(2) + 'f'.repeat(64);
  const report = inspectEthereum({
    transaction: { ...transaction, data },
    policy: { allowUnlimitedApprovals: false },
  });
  assert.equal(report.decision, 'blocked');
  assert.equal(report.summary.tokenCall.unlimitedApproval, true);
});
test('website decimal JSON boundary and malformed transaction expose errors', () => {
  assert.equal(parseJsonInput('{"value":"100"}').value, 100n);
  assert.throws(() => parseJsonInput('{"value":100}'), TxWardKitError);
  assert.throws(() => inspectEthereum({ transaction: '0x' }), TxWardKitError);
});
test('playground integration uses the real sample configuration and rejects oversized input', () => {
  for (const chain of ['bitcoin', 'ethereum']) {
    for (const [key, sample] of Object.entries(samples[chain])) {
      const result = inspectInput(
        chain,
        sample.transaction,
        sample.policy,
        sample.intent,
      );
      assert.equal(
        result.report.decision,
        key === 'approval' ? 'blocked' : key,
      );
    }
  }
  assert.throws(
    () => inspectInput('ethereum', ' '.repeat(MAX_INPUT + 1), '{}', ''),
    /limited/,
  );
  assert.throws(
    () =>
      inspectInput(
        'ethereum',
        samples.ethereum.passed.transaction,
        '{"typo":true}',
        '',
      ),
    /typo/,
  );
});
test('published website code examples execute against the installed SDK', () => {
  const execute = (code) => {
    const executable = code.replace(
      /import\s*{[\s\S]*?}\s*from\s*['"]txwardkit['"];?/g,
      '',
    );
    const names = Object.keys(sdk);
    new Function(...names, 'console', executable)(
      ...names.map((name) => sdk[name]),
      { log() {} },
    );
  };
  execute(ethereumCode);
  execute(bitcoinCode);
  for (const slug of [
    'quick-start',
    'raw-bitcoin-transactions',
    'ethereum-transaction-inspection',
    'nodejs-usage',
  ]) {
    const content = readFileSync(`content/${slug}.md`, 'utf8');
    const block = content.match(/```(?:typescript|javascript)\n([\s\S]*?)```/);
    assert.ok(block, `${slug} has an executable example`);
    execute(block[1]);
  }
});
