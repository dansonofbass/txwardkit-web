# Core concepts

Keep payloads, context, policy, intent and application decisions explicit.

## Inspection

Inspection validates request shapes, decodes a supported payload and normalizes a chain-specific summary. Caller metadata remains caller metadata; inspection never upgrades it to verified chain state.

## Monetary values

Programmatic money is bigint. Bitcoin uses satoshis; Ethereum native value and gas costs use wei. Token amounts remain token base units. JSON uses canonical unsigned decimal strings.

## Policy and intent

Policy defines allowed boundaries. Intent expresses the specific expected transaction. Use withIntent to include intent findings in the report decision.

## Live reports

Reports are frozen and carry a private runtime identity. Keep the live result from the same SDK entry for subsequent policy, intent and reporting APIs. JSON is a review record; reinspect original input after transport.

## Application boundary

applicationDecision rejects required unknowns by default. An empty or entirely inapplicable policy produces not_assessed. The caller remains responsible for the payload actually signed.
