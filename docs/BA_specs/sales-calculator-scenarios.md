---
feature: sales-calculator
version: 1.3
generated_by: siebel-meta-agent
generated_at: 2026-05-19T12:45:00Z
status: draft
---

# Feature: Sales Calculator

## Summary
Sales Calculator supports a guided quote journey for mobile and fixed services in Siebel Open UI. It initializes dynamic UI sections, evaluates coverage, supports plan and device selection, validates cart operations, enforces upgrade eligibility, and recalculates service totals. This BRD scopes client-side behavior and workflow integration points visible in Sales Calculator PR modules.

## Assumptions and Open Questions
- Assumption: `js/DFASalesCalculatorSSJViewPR.js` is the primary active PR implementation for current deployment.
- Assumption: Workflow responses for product, coverage, and eligibility retain current property-set structure.
- Open question: Whether `js/VHASalesCalculatorSSJViewPR_DCareFixed.js` supersedes DFA in all channels is `needs-review`.
- Open question: Required UX fallback when product workflow returns partial data is `needs-review`.

## Spec Sections Index

| Section | Description |
|---|---|
| Overview | Business intent and affected modules |
| Current State | Existing behavior before this change |
| Desired Behavior | Target behavior this feature delivers |
| Siebel Mapping | Applet, PM, PR, service, and config references |
| Open UI Design | PR/PM class structure and method responsibilities |
| Manifest Plan | Files to create, update, or register |
| Functional Rules | Business rules that must hold at runtime |
| Non-Functional Rules | Performance, security, and compatibility constraints |
| Acceptance Criteria | Measurable done conditions |
| Test Plan | Scenario IDs, test data, and environment requirements |
| Risks and Dependencies | Blockers, assumptions, and downstream impacts |
| Implementation Notes | Dev guidance and BA interpretation notes |

## Scenarios

### Scenario 1: Calculator UI initializes on Step 3
Given the user navigates to Sales Calculator view
When `ShowUI` executes
Then main tabs, device tabs, carousels, cart summary, and fixed-plan sections are rendered and hidden applets are suppressed

#### Notes
- Priority: High
- Related UI/Applet: Sales Calculator view, VHA SSJ Asset Form Applet
- Data conditions: Parent order context present in active view
- Lifecycle role: ShowUI
- Responsible module/file: `js/DFASalesCalculatorSSJViewPR.js`

#### Mappings
- Step: Given view opens -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `DFASalesCalculatorSSJViewPR.prototype.Init()`
- Step: When ShowUI runs -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `DFASalesCalculatorSSJViewPR.prototype.ShowUI()`
- Step: Then sections render -> Code: [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js) - `MainTabsUI()`, `DeviceTabUI()`, `DevicesCarousel()`, `FixedPlansUI()`

### Scenario 2: Coverage check updates address readiness and network availability
Given an address is selected in step 2
When coverage check is invoked from GetURL post-proxy flow
Then mobile and fixed coverage state is populated and step progression continues

#### Notes
- Priority: High
- Related UI/Applet: Step 2 coverage fields and result containers
- Data conditions: GNAF ID or latitude/longitude available
- Lifecycle role: BindEvents / feature
- Responsible module/file: `js/DFASalesCalculatorSSJViewPR.js`

#### Mappings
- Step: Given address selected -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - address select/change handlers in `BindEvents()`
- Step: When coverage triggered -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `AttachPostProxyExecuteBinding("GetURL", VHACovergaeCheck, ...)`
- Step: Then coverage UI updated -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `VHACovergaeCheck()`

### Scenario 3: Device and plan selection populate current line item
Given product data is available for selected journey type
When user selects a device variant and plan
Then currentRLI captures selected product attributes and selected plan details

#### Notes
- Priority: High
- Related UI/Applet: Device carousel and available plans containers
- Data conditions: Product Info workflow returns device and plan payload
- Lifecycle role: feature / BindEvents
- Responsible module/file: `js/DFASalesCalculatorSSJViewPR.js`

#### Mappings
- Step: Given data is fetched -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `getDeviceData(plancode)`
- Step: When device tile rendered/selected -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `CreateDeviceTiles(devices, targetedtab, sortBy, highlightedDevice)`
- Step: Then plan association updates -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - plan select/counter handlers in `BindEvents()`

### Scenario 4: Add to Cart persists valid service and recalculates totals
Given currentRLI has a valid combination
When Add to Cart is clicked
Then service entries are appended to `scJson.QuoteHeader.RootItem`, cart rows are rendered, and totals are recalculated

#### Notes
- Priority: High
- Related UI/Applet: New services cart container
- Data conditions: `errMsgs()` and `cartValidations()` pass
- Lifecycle role: BindEvents / feature / validation
- Responsible module/file: `js/DFASalesCalculatorSSJViewPR.js`

#### Mappings
- Step: Given service is valid -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `errMsgs()`, `cartValidations()`, `validationMsgs("addToCart")`
- Step: When Add to Cart executes -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `.vha-scj-step3-nxt` click handler
- Step: Then totals update -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `calcServiceTotal()`, `calcTotalCharges()`, `manageCartButtons("addedToCart")`

### Scenario 5: Update Cart for existing service enforces upgrade eligibility
Given user edits an existing service from cart
When Update Cart is clicked
Then journey type is determined and upgrade eligibility hard-stop or override logic gates update execution

#### Notes
- Priority: High
- Related UI/Applet: Existing service edit/update flow
- Risk type: validation / policy
- Lifecycle role: validation / feature
- Responsible module/file: `js/DFASalesCalculatorSSJViewPR.js`

#### Mappings
- Step: Given service is in edit mode -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `.vha-scj-step3-upd` existing-service branch
- Step: When eligibility check runs -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `determineJourneyType()` and `upgradeEligibilityCheck()`
- Step: Then hard-stop/override/update path applies -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `upgradeEligibilityshowPopupHardStop()`, `upgradeEligibilityshowPopupOverride()`, `updateExistingService()`

### Scenario 6: Negative path blocks service count overrun
Given the cart already contains 10 services
When user attempts Add to Cart or update as new-service flow
Then operation is blocked and warning is displayed without mutating quote state

#### Notes
- Priority: Medium
- Related UI/Applet: Cart summary warnings
- Risk type: validation / state
- Lifecycle role: validation
- Responsible module/file: `js/DFASalesCalculatorSSJViewPR.js`

#### Mappings
- Step: Given limit reached -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `.cart-container` count checks
- Step: When add/update attempted -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `.vha-scj-step3-nxt` and `.vha-scj-step3-upd` handlers
- Step: Then warning and early return -> Code: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `addToCartValidationChecks("exceedServices"|"exceedServiceCount")`

## Acceptance Criteria
- Functional:
  - UI initialization composes tabs, sections, and cart containers without missing mandatory blocks.
  - Coverage check maps selected address into mobile/fixed coverage states.
  - Device and plan selection writes deterministic values into currentRLI.
  - Add/Update cart keeps `scJson` and rendered cart in sync.
  - Upgrade ineligible flows block updates unless override criteria is satisfied.
- Non-functional:
  - Event handling remains delegated and resilient for dynamically rendered cards.
  - Workflow failures do not corrupt existing cart state.
- Out of scope:
  - Backend workflow redesign and response schema changes.
  - Manifest registration changes for non-sales-calculator modules.

## Coverage Checklist
- Happy path covered
- Key negative paths covered
- Step-level code mappings included
- Uncertain mappings marked as `needs-review`

## Change History
- v1.3 - regenerated by siebel-meta-agent at 2026-05-19T12:45:00Z
