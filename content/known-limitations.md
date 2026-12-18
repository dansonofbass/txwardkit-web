# Known limitations

A passing result means that supplied checks passed against supplied information.

## Outside scope

- Signing, broadcasting and wallet custody.
- Signature, consensus, balance, unspentness and nonce-state verification.
- Execution simulation or proof of contract behavior.
- L2 fee accounting, blobs, authorization transactions and account abstraction.
- PSBT v2 and automatic change detection.

## Information and trust

Bitcoin fees need every input value. Fee-rate policies need final size. Caller UTXO data, trusted ABI, policy and intent require application trust. Recognized ERC-20 selectors do not establish code behavior or token identity.

## Runtime identity

Live result identity is an in-process integrity boundary. It is not cryptographic authorization and cannot isolate malicious code executing in the same application.

## Experimental status

Version 0.1.0 has not received an independent audit. Do not infer universal transaction safety, external verification or production suitability from a passed report.
