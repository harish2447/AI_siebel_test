---
feature: sales-calculator
version: 1.3
generated_by: siebel-meta-agent
generated_at: 2026-05-19T12:45:00Z
status: draft
---

# Pseudocode: Sales Calculator

## Purpose
Define implementation-ready behavior for Sales Calculator so BA and engineering teams can trace business intent to concrete Open UI code. This document captures current implementation logic, expected runtime rules, and low-level pseudocode blocks mapped to real functions.

## Scope
- In scope: ShowUI composition, coverage check flow, product/plan selection, cart add/update, upgrade eligibility validation, MSP price recalculation.
- Out of scope: Workflow server internals, data model redesign, deployment manifest packaging.

## Module Summary
- Module: DFA Sales Calculator SSJ View PR
- Responsibilities: lifecycle orchestration, event binding, state transitions, workflow integration, validation and totals recalculation
- Files: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js), [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js)

## Spec Sections Index

| Section | Description |
|---|---|
| Overview | Business intent, objective, and affected modules |
| Current State | How the code currently behaves (before changes) |
| Desired Behavior | What the code should do after implementation |
| Siebel Mapping | Applet, PM, PR, service, and config references |
| Open UI Design | PR/PM class structure, method responsibilities |
| Manifest Plan | Files to create, update, or register in the manifest |
| Functional Rules | Business rules that must hold true at runtime |
| Non-Functional Rules | Performance, security, and compatibility constraints |
| Acceptance Criteria | Measurable conditions confirming the feature is done |
| Test Plan | Scenario IDs, test data, and environment requirements |
| Risks and Dependencies | Known blockers, assumptions, and downstream impacts |
| Implementation Notes | Dev guidance, backward-compatibility notes, BA interpretation |

## Overview
Sales Calculator manages a multi-step quote build journey. It initializes dynamic UI regions, consumes workflow responses for coverage and product data, and transforms user selections into quote JSON and cart UI.

## Current State
- PR constructor binds GetURL post-proxy callback to coverage logic.
- `ShowUI` assembles tabs/carousels and appends utility UI blocks.
- `BindEvents` drives selection, cart add/update, and validation flows.
- Quote and selected-service defaults are created from template helpers.

## Desired Behavior
- Deterministic state transitions from selection to cart persistence.
- Strong validation gates before adding/updating services.
- Upgrade edits gated by eligibility policy with hard-stop/override.
- Reliable recalculation of totals after MSP and cart changes.

## Siebel Mapping
- PR class: [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `SiebelAppFacade.DFASalesCalculatorSSJViewPR`
- Template helpers: [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js) - `OriginalJSON()`, `SelectedServiceJSON()`, UI builder functions
- Services used: `Workflow Process Manager`, `VF BS Process Manager`
- Applet context: active view applet map lookups for parent order and related applets

## Open UI Design
- `ShowUI`: rendering/setup only
- `BindData`: inherited data binding with minimal custom logic
- `BindEvents`: event listeners and flow orchestration
- `EndLife`: cleanup via superclass
- Helper/feature/validation functions: nested in PR module

## Manifest Plan
- No new files required for BRD regeneration.
- `needs-review`: confirm whether DFA or VHA SSJ PR is active in each deployment bundle.

## Functional Rules
- Maximum service count validation blocks add/update at threshold.
- Device selection without plan is invalid for plan-required paths.
- Existing service update path must pass eligibility gate before commit.
- Cart and pricing should refresh after mutations and MSP application.

## Non-Functional Rules
- Use delegated listeners for dynamic DOM.
- Avoid duplicate event registrations after rerender.
- Preserve lifecycle call order and superclass calls.

## Acceptance Criteria
- AC1: ShowUI renders required section containers.
- AC2: Coverage check updates readiness state from selected address.
- AC3: Selection flows populate currentRLI consistently.
- AC4: Add/Update writes correct cart rows and totals.
- AC5: Eligibility logic blocks or allows update per policy response.
- AC6: MSP recalculation updates service totals without stale values.

## Test Plan
- S1: UI initialization and hidden applet suppression.
- S2: Coverage check from normal and manual address sources.
- S3: Device + plan select across mobile/tablet tabs.
- S4: Add-to-cart positive and validation negative branches.
- S5: Existing-service update with hard-stop and override outcomes.
- S6: MSP apply and totals recalculation.

## Risks and Dependencies
- Dependency: workflow output schema for product and eligibility calls.
- Dependency: profile attributes (`VHANewOrg`, quote IDs, resume flags).
- Risk: behavior drift if VHA and DFA PR variants diverge.
- `needs-review`: cross-channel manifest precedence of PR variants.

## Implementation Notes
- Keep orchestration in lifecycle methods and move dense logic to helpers.
- Maintain `ShowUI -> BindData -> BindEvents -> EndLife` order.
- Keep validation and feature logic separate for safer refactors.

## Function: OriginalJSON
- Lifecycle Role: helper
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: initializes quote state for new/add flows.
- UI states changed: none.
- Workflow used: none.
- Data dependencies: none external.
- Selectors used: none.
- Repeated logic: default structure reused across add/update/reset operations.
- Mode-based conditions: none.
- Validation rules: none.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator Template
PURPOSE: Build canonical default quote JSON object

INPUTS:
  - none

OUTPUTS:
  - OrgJSON: Object (default quote header + root item model)

MAIN LOGIC:
FUNCTION OriginalJSON()

    INITIALIZE OrgJSON with QuoteHeader, ExistingCustDtls, NewCustDtls, RootItem defaults
    SET nested arrays for DeviceItem, TabletItem, SecondaryItem, AccItem and offer buckets
    RETURN OrgJSON

END FUNCTION

ERROR HANDLING:
  - Unexpected object mutation by callers -> caller should deep-clone before mutation

Code mapping:
- [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js) - `OriginalJSON()`

## Function: SelectedServiceJSON
- Lifecycle Role: helper
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: initializes existing-service contract UI model for edit paths.
- UI states changed: none.
- Workflow used: none.
- Data dependencies: none external.
- Selectors used: none.
- Repeated logic: default contract and plan placeholders.
- Mode-based conditions: none.
- Validation rules: none.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator Template
PURPOSE: Build existing service defaults used during edit/upgrade

INPUTS:
  - none

OUTPUTS:
  - selService: Object (existing contract UI structure)

MAIN LOGIC:
FUNCTION SelectedServiceJSON()

    INITIALIZE ExistingContractUI fields (current plan, discounts, device arrays)
    INITIALIZE PlanItem defaults for mapped plan updates
    RETURN selService

END FUNCTION

ERROR HANDLING:
  - Missing expected keys at runtime -> caller should repopulate via defensive checks

Code mapping:
- [js/DFASalesCalculatorSSJTemplate.js](js/DFASalesCalculatorSSJTemplate.js) - `SelectedServiceJSON()`

## Function: DFASalesCalculatorSSJViewPR.prototype.ShowUI
- Lifecycle Role: ShowUI
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: displays Sales Calculator step UI and initial containers.
- UI states changed: hides selected applets, injects tabs, carousels, fixed and cart sections.
- Workflow used: none directly.
- Data dependencies: active view applet map, org profile (`VHANewOrg`), template helper functions.
- Selectors used: `#s_<applet>_div`, `.vha-scj-parent-cont`, `.vha-scj-*` blocks.
- Repeated logic: org-specific branch behavior for TPG/iiNet messages and visibility.
- Mode-based conditions: org-specific branches (`TPG`, `iiNet`).
- Validation rules: none directly.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Render all step-3 UI containers and org-specific presentation

INPUTS:
  - activeView: Object (current Siebel view/applet map)
  - vVHANewOrg: String (profile attribute)

OUTPUTS:
  - DOM mutations for tabs/carousels/cart/fixed blocks

MAIN LOGIC:
FUNCTION ShowUI()

    CALL superclass ShowUI
    HIDE optional applets if present
    CALL MainTabsUI(), DeviceTabUI(), DevicesCarousel(), TabletsMbbUI(), AccessoryUI(), WearblesUI(), CartSummaryUI(), CheckstorestockUI(), FixedModemUI(), FixedPlansUI()
    APPLY org-specific text and hide/show rules
    APPEND loading icon container

END FUNCTION

ERROR HANDLING:
  - Missing applet map entries -> skip hide calls safely
  - Missing org profile value -> default to base rendering path

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `DFASalesCalculatorSSJViewPR.prototype.ShowUI()`

## Function: VHACovergaeCheck
- Lifecycle Role: feature
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: coverage check after address selection/manual address retrieval.
- UI states changed: updates coverage flags and result labels for mobile/fixed sections.
- Workflow used: `VF BS Process Manager` with CoverageCheck method.
- Data dependencies: address response (`sResp`, `sManualAddrOutput`), workflow service output, `MapShed` object.
- Selectors used: coverage result containers and status text selectors.
- Repeated logic: network property mapping loop per site/propName.
- Mode-based conditions: GNAF-based vs lat/long-based request path.
- Validation rules: requires GNAF ID or both coordinates.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Convert address context into structured coverage availability state

INPUTS:
  - sResp: Object (address autocomplete response)
  - sManualAddrOutput: Object (manual address workflow response)

OUTPUTS:
  - MapShed: Object (coverage booleans)
  - Updated coverage UI sections

MAIN LOGIC:
FUNCTION VHACovergaeCheck()

    EXTRACT gnafPid, longitude, latitude with fallback order (manual output then sResp)
    IF no valid gnaf or coordinates
        RETURN without invoking workflow

    BUILD workflow input for CoverageCheck
    INVOKE VF BS Process Manager
    PARSE ResultSet coverage rows
    FOR EACH site and property
        MAP property to corresponding MapShed boolean
    UPDATE coverage UI labels, visibility, and downstream status markers

END FUNCTION

ERROR HANDLING:
  - Workflow failure -> keep previous UI state and avoid state corruption
  - Missing property keys -> skip mapping for unknown keys

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `VHACovergaeCheck()`

## Function: getDeviceData
- Lifecycle Role: feature
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: fetches products/plans for selected journey and optional plan code.
- UI states changed: warning messages and search/autocomplete sources.
- Workflow used: `Workflow Process Manager` with `VHA DFA Product Info Process`.
- Data dependencies: workflow result payload, `currentRLI[0].SrvType`, org profile.
- Selectors used: `.vha-scj-search-mobile`, warning boxes.
- Repeated logic: filter by product `Type`, `Plan_Type`, and dedupe plans.
- Mode-based conditions: `Connect with device`, `Connect sim only`, `Upgrade`.
- Validation rules: show warning when no device matches selected plan.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Query product info and build grouped device/plan collections

INPUTS:
  - plancode: String (optional)
  - current service type and org profile attributes

OUTPUTS:
  - grouped mobile/tablet devices
  - filtered plan arrays for display

MAIN LOGIC:
FUNCTION getDeviceData(plancode)

    BUILD product info workflow input (process name, type, org)
    SET source mode to All or Plan_Code
    INVOKE workflow process
    FILTER device rows by allowed type list
    SPLIT rows into voice and MBB buckets
    IF no devices
        SHOW warning message
    GROUP devices (mobile/tablet)
    PREPARE and deduplicate plan arrays
    RENDER plans for default tab where needed
    REGISTER autocomplete sources for search fields

END FUNCTION

ERROR HANDLING:
  - Empty workflow response -> preserve UI and show warning
  - Missing keys in row payload -> skip malformed rows

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `getDeviceData(plancode = "")`

## Function: CreateDeviceTiles
- Lifecycle Role: feature
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: displays selectable device cards with color/storage/term and insurance options.
- UI states changed: re-renders carousel cards and selected card attributes.
- Workflow used: none directly (consumes workflow-populated collections).
- Data dependencies: grouped devices, insurance lists (`primaryConnect`/`primaryUpgrade`), current service type.
- Selectors used: `.carosuel-main[data-id="..."] .vha-scj-carousel`, device dropdown selectors.
- Repeated logic: sort profile switch (popular/latest/price high/price low/highlight).
- Mode-based conditions: targeted tab (`mobile`, `tablet`, accessory-like).
- Validation rules: none directly; relies on subsequent selection validation.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Render dynamic device cards for selected tab and sort mode

INPUTS:
  - devices: Array
  - targetedtab: String
  - sortBy: String
  - highlightedDevice: Object (optional)

OUTPUTS:
  - device card DOM with option controls and derived monthly pricing

MAIN LOGIC:
FUNCTION CreateDeviceTiles(devices, targetedtab, sortBy, highlightedDevice)

    SELECT insurance list based on current journey type
    COMPUTE delivery snippet based on tab
    RESET carousel container for targeted tab
    FOR EACH device in devices
        PICK config according to sort mode
        COMPUTE totalCost and monthlyPrice
        BUILD dropdown options for storage, color, term
        RESOLVE image URL via utility
        APPEND card HTML into carousel
    END FOR

END FUNCTION

ERROR HANDLING:
  - Missing pricing fields -> default numeric values to 0
  - Missing image mapping -> fallback to default device image

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `CreateDeviceTiles(devices, targetedtab, sortBy, highlightedDevice)`

## Function: cartValidations
- Lifecycle Role: validation
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: validates tab-specific mandatory plan prerequisites.
- UI states changed: warning popups and warning text per tab.
- Workflow used: none.
- Data dependencies: `CurrentTab`, `currentRLI` selected items.
- Selectors used: `.current-plan-warning-box`, `.accessory_popup`, `.wearable_popup`.
- Repeated logic: checks for empty plan/device/fixed combinations.
- Mode-based conditions: Accessory tab and wearable tab specific branches.
- Validation rules: selecting accessory/wearable/device without plan is blocked.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Block invalid add/update attempts before cart mutation

INPUTS:
  - CurrentTab: String
  - currentRLI: Array (active service item)

OUTPUTS:
  - errMsg: String or undefined

MAIN LOGIC:
FUNCTION cartValidations()

    IF CurrentTab is Accessory
        IF no plan/device/fixed selection present
            SHOW accessory warning
    IF CurrentTab is wearable
        IF no plan/device/fixed selection present
            SHOW wearable warning

    IF device or tablet selected AND no plan selected
        SHOW global plan warning
        RETURN validation message

    HIDE global warning when valid

END FUNCTION

ERROR HANDLING:
  - Missing nested properties -> treat as empty selection using defensive checks

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `cartValidations()`

## Function: upgradeEligibilityCheck
- Lifecycle Role: validation
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: validates whether existing service update can proceed.
- UI states changed: displays hard-stop or override popup; triggers update on pass.
- Workflow used: `Workflow Process Manager` with `VHA SSJ Check Upgrade Eligibility WF`.
- Data dependencies: `ssjUpgradeType`, existing service from `scJson`, workflow response flags.
- Selectors used: `#vha-edit-lnk` and popup containers.
- Repeated logic: branch on upgrade type and override eligibility flags.
- Mode-based conditions: `Upgrade to New plan` vs `Upgrade RRP on Installment`.
- Validation rules: block update for ineligible states; require override flow where applicable.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Enforce upgrade eligibility policy before updating existing service

INPUTS:
  - ssjUpgradeType: String
  - selected existing service (from edit link and scJson)

OUTPUTS:
  - boolean-style gating effect (continue update or stop with popup)

MAIN LOGIC:
FUNCTION upgradeEligibilityCheck()

    IF ssjUpgradeType is empty
        RETURN false

    RESOLVE edited MSISDN and existing service record
    IF upgrade type requires eligibility check
        CALL upgradeEligibiltyBsCall(existingService)

    EVALUATE response flags: EnableTenureOverride, DisplayEligForUpgrade, DisplayEligForOutright

    IF override enabled
        IF ineligible -> show hard-stop and return false
        IF conditional -> show override popup and return false
        ELSE -> call updateExistingService()
    ELSE
        IF ineligible -> show hard-stop and return false
        ELSE -> call updateExistingService()

END FUNCTION

ERROR HANDLING:
  - Missing workflow response -> no update; maintain edit state and return
  - Missing edited MSISDN -> return false without mutation

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `upgradeEligibilityCheck()`

## Function: addMSPitems and recalculateCartPrices
- Lifecycle Role: feature
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: applies MSP discounts to cart rows after offer evaluation.
- UI states changed: inserts/removes MSP discount rows and updates totals.
- Workflow used: none directly (uses previously computed `mspOffers` state).
- Data dependencies: `scJson.QuoteHeader.RootItem`, `ExistingServices`, `mspOffers` fields.
- Selectors used: `#cart-container-*`, `#prod-list`, `.mspoffer`, `.mspoffer-new`.
- Repeated logic: per-service discount formatting and append/remove behavior.
- Mode-based conditions: new-service MSP vs existing-service delta MSP.
- Validation rules: only positive discount amounts are rendered.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Render MSP discount rows and refresh displayed service totals

INPUTS:
  - scJson quote state with mspOffers

OUTPUTS:
  - Updated cart DOM discount rows
  - Recomputed totals via service total functions

MAIN LOGIC:
FUNCTION addMSPitems()

    INITIALIZE MSPpresent and hide transient messages

    FOR EACH new service item
        REMOVE existing mspoffer rows
        IF discount exists and is positive
            APPEND discount row to service product list

    FOR EACH existing service item
        COMPARE previous vs new MSP eligibility/discount values
        CLEAN stale mspoffer-new nodes
        APPLY strike-through to old discount when becoming ineligible
        IF new eligibility is valid and value positive
            APPEND new discount row

    CALL recalculateCartPrices()
    SET MSP availability flag
    RETURN MSPpresent

END FUNCTION

FUNCTION recalculateCartPrices()

    FOR EACH cart container
        CALL calcServiceTotal(containerId)
        CALL calcTotalCharges()

END FUNCTION

ERROR HANDLING:
  - Missing cart nodes -> skip append/remove operations
  - Empty discount value -> coerce to 0 and suppress render

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `addMSPitems()`
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `recalculateCartPrices()`

## Function: DFASalesCalculatorSSJViewPR.prototype.EndLife
- Lifecycle Role: EndLife
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: none.
- UI states changed: none directly; lifecycle cleanup delegated to superclass.
- Workflow used: none.
- Data dependencies: none.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: none.
- Validation rules: none.

### Low-Level PseudoCode Template
MODULE: DFA Sales Calculator PR
PURPOSE: Execute lifecycle teardown

INPUTS:
  - lifecycle context

OUTPUTS:
  - superclass cleanup execution

MAIN LOGIC:
FUNCTION EndLife()

    CALL superclass EndLife

END FUNCTION

ERROR HANDLING:
  - none beyond superclass handling

Code mapping:
- [js/DFASalesCalculatorSSJViewPR.js](js/DFASalesCalculatorSSJViewPR.js) - `DFASalesCalculatorSSJViewPR.prototype.EndLife()`

## Data Flows and Dependencies
- Reads from: profile attributes, active applet data, workflow output property sets, in-memory `scJson`/`currentRLI`.
- Writes to: `scJson.QuoteHeader.*`, DOM cart/coverage sections, warning and status text blocks.
- Calls: workflow process manager services, utility helpers, totals functions.
- Events raised: click/change/autocomplete select handlers in `BindEvents()`.

## Failure and Edge Cases
- Add/update blocked when service count exceeds allowed threshold.
- Device selection without plan triggers warning and prevents progression.
- Upgrade ineligible path triggers hard-stop popup.
- `needs-review`: if workflow payload shape changes, parser branches may silently skip mappings.

## Notes for Implementer
- Keep business logic out of ShowUI where possible.
- Extract validation and pricing helpers into isolated modules before major enhancement.
- Confirm DFA/VHA variant precedence before production patching.

## Code Splitting Guidance

| Function | Lifecycle Role | Target File |
|---|---|---|
| ShowUI orchestration | ShowUI | js/salescalc/dom.js |
| Event handlers for step3 | BindEvents | js/salescalc/events.js |
| Coverage check adapters | feature | js/salescalc/feature/coverage.js |
| Product and tile builders | feature | js/salescalc/feature/products.js |
| Cart add/update orchestration | feature | js/salescalc/feature/cart.js |
| Upgrade policy checks | validation | js/salescalc/validation/upgrade.js |
| Shared quote/template builders | shared | js/salescalc/shared/templates.js |

### Dependency extraction order
1. Constants (no dependencies)
2. Pure helper functions (depend only on constants)
3. Event handlers (depend on helpers and DOM)
4. Feature logic (depend on helpers, validation, and events)
5. Main PR shell (orchestration only — no inline logic)

Rules: avoid circular dependencies, preserve superclass calls, maintain lifecycle order (ShowUI → BindData → BindEvents → EndLife).

## Coverage Checklist
- Each function block maps to at least one real file/symbol
- Side effects and events are identified
- Error paths are documented
- Assumptions are explicit

## Change History
- v1.3 - regenerated by siebel-meta-agent at 2026-05-19T12:45:00Z
