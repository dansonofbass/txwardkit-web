# ERC-20 inspection

Decode transfer, approve and transferFrom calldata into token-call fields.

## Reported fields

summary.tokenCall includes method, amount, unlimitedApproval and the relevant recipient, spender or from address. Amount is in token base units; the SDK does not fetch decimals or establish token identity.

## Approval restrictions

```typescript
const policy = {
  allowedTokenSpenders: ['0x1111111111111111111111111111111111111111'],
  allowUnlimitedApprovals: false,
  allowUnknownCalldata: false,
};
```

## Canonical calldata

Recognized calls must round-trip through canonical ABI encoding, with exact argument lengths and zero address padding. Unlimited approval is the all-ones uint256 amount; other large allowances may still need restrictions.

## Trust boundary

A selector does not prove contract behavior. Recognized ERC-20 calls produce a visible warning. Trusted ABI decoding can describe additional functions; it does not simulate execution. For intent, supply exact calldata and explicit expected approval amounts.
