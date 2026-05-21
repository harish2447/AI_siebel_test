---
feature: one-sq-coverage-check
version: 1.1
generated_by: GitHub Copilot (Raptor mini Preview)
generated_at: 2026-05-21T00:00:00Z
status: draft
---

# Feature: One SQ coverage check

## Summary
One SQ coverage check delivers a single address qualification flow that prepares both mobile and fixed coverage state, stores fixed-network One SQ details, and gates recommendation progression until coverage has been prepared.

## Business objective
Enable consultants to resolve address qualification in one action so that recommendations are based on prepared coverage and fixed-network details rather than on incomplete address state.

## Scope
- In scope:
  - Recommendations view address selection and manual/new-address entry
  - One SQ preparation for new and existing addresses
  - Coverage button confirmation and recommendation gating
  - Coverage results rendering in the Coverage Check applet
- Out of scope:
  - backend coverage engine implementation
  - offer ranking logic beyond the gate state
  - unrelated address search screens

## Assumptions and open questions
- Assumption: The new-address path uses `window.coverageCheckRes` and `TriggerNBNAddress()` to build the One SQ request payload.
- Assumption: The existing-address path uses `existAddrNbnResp` and stored selected address coordinates.
- Assumption: Coverage results are rendered from shared globals in `VHACoverageCheckAppletPR.ShowUI`.
- Open question: Should `GNAFId` fallback normalization be standardized for `GnafPid` / `gnafPid` across manual, existing, and new address payloads?
- Open question: Does a partial One SQ response still permit `Get Recommendations` once the coverage check button is confirmed?

## Scenarios

### Scenario 1: Initialize recommendations coverage state on view load
Given the consultant opens the recommendations view
When the view PR `ShowUI` runs
Then billing account and address selectors are initialized, coverage controls start disabled, and shared globals are reset

Notes:
- Priority: High
- Lifecycle role: ShowUI
- Primary code: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L49)

Mappings:
- Given view opens -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L49) - `VHARecommendationsViewPR.prototype.ShowUI`
- Then shared globals reset -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1) - global variables initialization
- Then controls disabled -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L52)

### Scenario 2: Prepare One SQ coverage for a new address
Given the consultant selects `Enter new address` and types a validated autocomplete address
When `TriggerNBNAddress()` is called for the new-address path
Then `window.coverageCheckRes` is populated, `VHAOneSQRESTAPI` is invoked, and the Prepare Coverage Check button becomes enabled

Notes:
- Priority: High
- Lifecycle role: BindEvents / feature helper
- Primary code: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L933)

Mappings:
- Given new address mode -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L315) - existing address dropdown logic
- When new address helper runs -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L933) - `TriggerNBNAddress()`
- Then One SQ call built -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1029)
- Then coverage button enabled -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1146)

### Scenario 3: Prepare One SQ coverage for an existing saved address
Given the consultant selects a saved address from the existing address dropdown
When `existingAddressPSMACall(selectedBA)` executes
Then `existAddrNbnResp` is set by calling `VHAOneSQRESTAPI` with the stored address identifier and coordinates, and the Prepare Coverage Check button is enabled

Notes:
- Priority: High
- Lifecycle role: feature helper
- Primary code: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2224)

Mappings:
- Given existing address selected -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L315)
- When helper executes -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2224)
- Then One SQ call built -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2271)
- Then button enabled -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2281)

### Scenario 4: Confirm Prepare Coverage Check and gate recommendations
Given coverage has been prepared for either a new or existing address
When the consultant clicks `#vha-ign-coveragecheck`
Then intent capture is executed, a prepared message appears, recommendation progression is enabled, and the coverage button is disabled after click

Notes:
- Priority: High
- Lifecycle role: BindEvents
- Primary code: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1805)

Mappings:
- When button click occurs -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1805)
- Then intent capture runs -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1809)
- Then prepared message shown -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1827)
- Then `enableGetrecomBtn()` can enable recommendations -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2208)

### Scenario 5: Render coverage results in the coverage applet
Given one or more shared coverage payload globals exist
When the coverage applet `ShowUI` executes
Then mobile/fixed coverage tiles and One SQ fixed-network details are mapped and displayed

Notes:
- Priority: High
- Lifecycle role: ShowUI
- Primary code: [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L64)

Mappings:
- Given shared globals exist -> [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L69)
- When coverage check service runs -> [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L76)
- Then mobile/fixed status classes update -> [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L105)
- Then One SQ details populate fixed section -> [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L289)

### Scenario 6: Prevent progression when coverage cannot be prepared
Given the address mode is invalid or no valid address context exists
When the consultant clicks `Prepare coverage check`
Then a failure message is displayed, the coverage button is disabled, and recommendation progression remains gated

Notes:
- Priority: Medium
- Lifecycle role: validation
- Primary code: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1853)

Mappings:
- When invalid preparation happens -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1853)
- Then failure message is appended -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1853)
- Then coverage button stays disabled -> [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1859)

## Acceptance criteria
- AC1: Consultant can prepare coverage check for both a new typed address and an existing saved address.
- AC2: Coverage applet displays mobile and fixed coverage results after preparation.
- AC3: Existing-address One SQ call uses stored address identifier plus latitude/longitude.
- AC4: Prepare coverage check click always captures intent and shows either prepared or failure state.
- AC5: `Get Recommendations` remains gated until coverage preparation is confirmed.

## Coverage checklist
- Happy path for new and existing address flows
- Coverage rendering in the applet
- Recommendation gating path
- Negative/failure path included
- Traceable code mappings included
