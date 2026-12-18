# Introduction

TxWardKit is an offline inspection and policy layer for Bitcoin and Ethereum. Supply a transaction, configuration and optional intent; receive normalized values and explicit findings. Your application controls signing and broadcasting.

## Where it fits

Place inspection immediately before the signing boundary. Decode the payload, evaluate meaningful rules, compare intent, then bind the exact inspected payload to the payload your application signs.

## What it does

- Bitcoin raw transaction and PSBT v0 inspection.
- Ethereum structured and serialized transaction inspection.
- Exact integer monetary arithmetic.
- Configurable policies, intent comparison and immutable reports.
- A CLI and browser-compatible SDK.

## Start building

[Install the package](/docs/installation), run the [quick start](/docs/quick-start), or use the [playground](/playground).

## Experimental status

Version 0.1.0 has not received an independent security audit. Static inspection cannot establish transaction safety. Read the [security model](/docs/security-model) before integration.
