---
feature: sales-calculator
version: 1.3
generated_by: siebel-meta-agent
generated_at: 2026-05-19T12:45:00Z
status: draft
---

# Mapping: Sales Calculator

## Purpose
Map scenario steps and pseudocode function blocks to concrete Sales Calculator code symbols for implementation handoff and BA traceability.

## Scenario Step to Code Mapping

| Scenario ID | Step | Code | Lifecycle Role | Status |
|---|---|---|---|---|
| S1 | Given calculator view opens | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `DFASalesCalculatorSSJViewPR.prototype.Init()` | helper | verified |
| S1 | When ShowUI executes | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `DFASalesCalculatorSSJViewPR.prototype.ShowUI()` | ShowUI | verified |
| S1 | Then sections render | [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js) - `MainTabsUI()`, `DeviceTabUI()`, `DevicesCarousel()`, `FixedPlansUI()` | ShowUI/helper | verified |
| S2 | Given address selected | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - address handlers in `BindEvents()` | BindEvents | verified |
| S2 | When coverage callback runs | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `AttachPostProxyExecuteBinding("GetURL", VHACovergaeCheck, ...)` | feature | verified |
| S2 | Then availability state updates | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `VHACovergaeCheck()` | feature | verified |
| S3 | Given product data is loaded | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `getDeviceData(plancode)` | feature | verified |
| S3 | When device tile is selected | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `CreateDeviceTiles(...)` and select handlers | BindEvents/feature | verified |
| S3 | Then currentRLI is updated | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - plan/device assignment in `BindEvents()` | feature | verified |
| S4 | Given validations pass | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `errMsgs()`, `cartValidations()`, `validationMsgs("addToCart")` | validation | verified |
| S4 | When Add to Cart runs | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `.vha-scj-step3-nxt` click handler | BindEvents/feature | verified |
| S4 | Then totals recalc | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `calcServiceTotal()`, `calcTotalCharges()` | feature | verified |
| S5 | Given existing service edit mode | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `.vha-scj-step3-upd` existing branch | BindEvents | verified |
| S5 | When journey type evaluated | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `determineJourneyType()` | feature | verified |
| S5 | Then eligibility gate enforced | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `upgradeEligibilityCheck()` | validation | verified |
| S5 | Then hard-stop/override shown | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `upgradeEligibilityshowPopupHardStop()`, `upgradeEligibilityshowPopupOverride()` | validation | verified |
| S6 | Given max services reached | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - cart length checks in add/update handlers | validation | verified |
| S6 | When add/update attempted | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `.vha-scj-step3-nxt`, `.vha-scj-step3-upd` | BindEvents | verified |
| S6 | Then operation is blocked | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `addToCartValidationChecks("exceedServices"|"exceedServiceCount")` | validation | verified |

## Pseudocode Block to Code Mapping

| Pseudocode Block | File | Symbol | Lifecycle Role | Status |
|---|---|---|---|---|
| Quote default model | [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js) | `OriginalJSON()` | helper | verified |
| Existing-service default model | [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js) | `SelectedServiceJSON()` | helper | verified |
| Render sales calculator UI | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `DFASalesCalculatorSSJViewPR.prototype.ShowUI()` | ShowUI | verified |
| Coverage processing | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `VHACovergaeCheck()` | feature | verified |
| Product and plan fetch | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `getDeviceData(plancode = "")` | feature | verified |
| Device card rendering | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `CreateDeviceTiles(devices, targetedtab, sortBy, highlightedDevice)` | feature | verified |
| Cart prerequisite validation | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `cartValidations()` | validation | verified |
| Upgrade policy gate | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `upgradeEligibilityCheck()` | validation | verified |
| MSP injection | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `addMSPitems()` | feature | verified |
| Price recalculation | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `recalculateCartPrices()` | feature | verified |
| Lifecycle cleanup | [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) | `DFASalesCalculatorSSJViewPR.prototype.EndLife()` | EndLife | verified |

## Dependency Context
- PR lifecycle methods orchestrate template helpers and nested feature functions.
- Coverage uses post-proxy callback binding and workflow invocation.
- Cart mutation and totals rely on in-memory `scJson` and `currentRLI`.
- MSP and upgrade logic depend on workflow response attributes and cart DOM nodes.

## Verified vs Assumed
- Verified:
  - Core lifecycle methods and feature functions exist in DFA Sales Calculator PR.
  - Template helper functions exist and are referenced by PR logic.
- Assumed (`needs-review`):
  - Deployment precedence between DFA and VHA SSJ Sales Calculator PR variants.
  - Workflow response schema stability across all channels.

## BA Review and Handoff Checks
- Each scenario step is mapped to concrete file/symbol locations.
- Pseudocode function blocks map to verified symbols.
- Uncertain deployment concerns are explicitly flagged.

## Change History
- v1.3 - regenerated by siebel-meta-agent at 2026-05-19T12:45:00Z
