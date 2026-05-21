---
feature: one-sq-coverage-check
version: 1.1
generated_by: GitHub Copilot (Raptor mini Preview)
generated_at: 2026-05-21T00:00:00Z
status: draft
---

# Pseudocode: One SQ coverage check

## Purpose
Capture feature-level logic and implementation-ready pseudocode for One SQ coverage preparation and coverage result rendering in Siebel Open UI.

## Module summary
- `js/VHARecommendationsViewPR.js` – address selection, One SQ preparation, coverage confirmation, and recommendation gating.
- `js/VHACoverageCheckAppletPR.js` – coverage rendering and UI status mapping.

## Lifecycle classification
- ShowUI
  - `VHARecommendationsViewPR.prototype.ShowUI`
  - `VHACoverageCheckAppletPR.prototype.ShowUI`
- BindEvents
  - `#vha-ign-coveragecheck` click handler in `VHARecommendationsViewPR.js`
  - `VHACoverageCheckAppletPR.prototype.BindEvents`
- Helper / feature
  - `TriggerNBNAddress()` in `VHARecommendationsViewPR.js`
  - `existingAddressPSMACall(selectedBA)` in `VHARecommendationsViewPR.js`
  - `enableGetrecomBtn()` in `VHARecommendationsViewPR.js`

## Function: VHARecommendationsViewPR.prototype.ShowUI
Lifecycle role: ShowUI
Code mapping: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L49)

### Behavior Extraction
- User actions: page load and view initialization.
- UI states changed:
  - disables recommendation button and coverage sections initially.
  - hides site qualification container.
  - sets billing and address selection state.
- Workflows used:
  - `VHA CID Account Details WF` via Workflow Process Manager.
- Business Services used:
  - `Workflow Process Manager`.
- Data dependencies:
  - `CustomerAccountId`, `Login Name`, `OrderId`, `IntentCaptureId`, address lists from account details.
- Selectors used:
  - `#vha-ign-getrecombutton`, `#vha-ign-billingAccounts`, `#vha-ign-ExistingAddresslistoptions`, `#vha-ign-coveragecheck`, `.sitequalificationcontainer`.
- Repeated logic:
  - populating billing accounts and address options after account details load.
- Mode-based conditions:
  - address selection path changes when the selected list value is `Enter new address`.
- Validation rules:
  - keep recommendation and coverage actions disabled until address context is valid.

### Low-Level PseudoCode Template
MODULE: Recommendations View PR
PURPOSE: initialize address/coverage preconditions and load account context

INPUTS:
- profile attributes
- workflow output XML containing account and address data

OUTPUTS:
- initialized UI state
- disabled flows until preparation readiness

MAIN LOGIC:
1. call parent `ShowUI()`.
2. disable recommendation and coverage buttons.
3. hide coverage qualification section.
4. read `CustomerAccountId` and `Login Name` profile attributes.
5. invoke `Workflow Process Manager` with `VHA CID Account Details WF`.
6. parse returned XML and populate billing accounts and existing address list.
7. attach change listeners to billing account and existing address selectors.
8. if a saved billing account exists, refresh address options.

ERROR HANDLING:
- if XML account payload is missing, preserve disabled state and avoid uninitialized address actions.

## Function: TriggerNBNAddress
Lifecycle role: helper / feature
Code mapping: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L933)

### Behavior Extraction
- User actions: selecting or validating a new autocomplete address.
- UI states changed:
  - enables the Prepare Coverage Check button on success.
- Workflows used:
  - `VHA Generic VBC` via Workflow Process Manager.
  - `VHAOneSQRESTAPI` via `VF BS Process Manager`.
- Business Services used:
  - `Workflow Process Manager`
  - `VF BS Process Manager`
- Data dependencies:
  - `window.coverageCheckRes.address.properties`
  - `OrderId`
  - profile values for multi-address selection.
- Selectors used:
  - none directly; state is updated through globals and later UI controls.
- Repeated logic:
  - address property normalization for unit, lot, street, and suburb fields.
- Mode-based conditions:
  - additional multi-address selection behavior when `MultiAddr` is `Y`.
- Validation rules:
  - rejects addresses with invalid `postal_delivery_type`.

### Low-Level PseudoCode Template
MODULE: Recommendations View PR
PURPOSE: build One SQ payload for typed/new address and fetch fixed-network response

INPUTS:
- validated address response (`coverageCheckRes`)
- global `OrderId`

OUTPUTS:
- `window.nbnResp`
- enabled Prepare Coverage Check button
- `newAddressFlag = true`

MAIN LOGIC:
1. prepare Workflow Process Manager input for `VHA Generic VBC`.
2. normalize address components from `coverageCheckRes.address.properties`.
3. set props `PropSet1..PropSet9` for suburb, street, type, building, unit, block, postcode, and state.
4. invoke `VF BS Process Manager` with `VHA Sales Calculator BS` and method `VHAOneSQRESTAPI`.
5. if multi-address results are returned, render a selection popup and set profile attrs based on the selected location.
6. assign `window.nbnResp = OutputsResp` and enable `#vha-ign-coveragecheck`.

ERROR HANDLING:
- if address payload is invalid or missing required coordinates, abort and do not mark the flow ready.

## Function: existingAddressPSMACall(selectedBA)
Lifecycle role: helper / feature
Code mapping: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2224)

### Behavior Extraction
- User actions: selecting a saved existing address from the dropdown.
- UI states changed:
  - enables Prepare Coverage Check when the helper succeeds.
- Workflows used:
  - `VHA Generic VBC` via Workflow Process Manager.
  - `VHAOneSQRESTAPI` via `VF BS Process Manager`.
- Business Services used:
  - `Workflow Process Manager`
  - `VF BS Process Manager`
- Data dependencies:
  - `ExistAddrPsma` saved address list
  - `selectedAddress.address_identifier`
  - `selectedAddress.latitude` and `selectedAddress.longitude`
  - `OrderId`
- Selectors used:
  - `#vha-ign-coveragecheck`
- Repeated logic:
  - mapping address field names to generic `PropSet` values.
- Mode-based conditions:
  - only executes if the selected saved address object is found.
- Validation rules:
  - if the selected address cannot be resolved, the flow remains disabled.

### Low-Level PseudoCode Template
MODULE: Recommendations View PR
PURPOSE: build One SQ payload for existing saved address and fetch fixed-network response

INPUTS:
- saved address label from dropdown
- `ExistAddrPsma` candidate list

OUTPUTS:
- `window.existAddrNbnResp`
- enabled Prepare Coverage Check button
- `sAddressType = "Existing"`

MAIN LOGIC:
1. find the selected address object in `ExistAddrPsma`.
2. if not found, leave state unchanged.
3. prepare generic VBC request input with selected address fields.
4. invoke `VF BS Process Manager` for `VHAOneSQRESTAPI`.
5. store `window.existAddrNbnResp`.
6. enable `#vha-ign-coveragecheck`.

ERROR HANDLING:
- if a required address field or coordinates are missing, do not enable the button.

## Function: coverage check button click handler
Lifecycle role: BindEvents
Code mapping: [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1805)

### Behavior Extraction
- User actions: clicking the Prepare Coverage Check button.
- UI states changed:
  - shows a success or failure coverage result message.
  - disables the coverage button after click.
  - may enable recommendation progression.
- Workflows used:
  - `VHA Pega Capture Intent Click WF` via Workflow Process Manager.
- Business Services used:
  - `Workflow Process Manager`
- Data dependencies:
  - `OrderId`, `IntentCaptureId`, `newAddressFlag`, selected address dropdown value.
- Selectors used:
  - `#vha-ign-coveragecheck`, `#vha-ign-coveragecheckresult`, `#vha-ign-ExistingAddresslistoptions`, `#vha-scj-step2-address`.
- Repeated logic:
  - separate prepared message composition for new versus existing addresses.
- Mode-based conditions:
  - if `Enter new address`, then verify typed address text before success display.
- Validation rules:
  - if no valid address context is available, append a failure notification and disable the button.

### Low-Level PseudoCode Template
MODULE: Recommendations View PR
PURPOSE: confirm coverage preparation and gate next-step recommendations

INPUTS:
- selected address mode and current form values
- `OrderId`, `IntentCaptureId`

OUTPUTS:
- captured intent record
- visible prepare status message
- recommendation gate state via `enableGetrecomBtn()`

MAIN LOGIC:
1. call `VHA Pega Capture Intent Click WF` with `ServiceQualification=true`.
2. clear any prior failure message.
3. inspect the dropdown value and new address flag.
4. if `Enter new address` and typed address exists, show prepared success.
5. if existing address is selected, show prepared success.
6. otherwise append a failure message using `.coveragecheckresultfailure`.
7. call `enableGetrecomBtn()`.
8. set `newAddressFlag = false` and disable the coverage button.

ERROR HANDLING:
- if intent capture fails, preserve the current UI state and surface the current status messaging.

## Function: VHACoverageCheckAppletPR.prototype.ShowUI
Lifecycle role: ShowUI
Code mapping: [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L64)

### Behavior Extraction
- User actions: loading the coverage check applet.
- UI states changed:
  - hides the update cart button.
  - reveals coverage result sections when payload exists.
- Workflows used:
  - `CoverageCheck` via `VHA Store Pickup Reservation Service Sales Calc`.
- Business Services used:
  - `VF BS Process Manager` for One SQ output is consumed earlier.
  - `VHA Store Pickup Reservation Service Sales Calc` for coverage rendering.
- Data dependencies:
  - `window.coverageCheckRes`, `window.nbnResp`, `window.existAddrNbnResp`, `window.sManualAddrRes`.
- Selectors used:
  - coverage result containers like `#vha-sc-4G-Avl`, `#preferredwholesaler`, `#internetlocationID`, `#serviceClass`.
- Repeated logic:
  - iterating service result rows to populate `MapShed` coverage state.
- Mode-based conditions:
  - uses `sResp`, `sExitAddrResp`, or `sManualAddrRes` depending on available source.
- Validation rules:
  - only shows fixed/mobile coverage sections once result data is present.

### Low-Level PseudoCode Template
MODULE: Coverage Check Applet PR
PURPOSE: render mobile and fixed coverage results using shared One SQ payloads

INPUTS:
- shared coverage globals

OUTPUTS:
- mobile coverage tiles
- fixed coverage fields and One SQ details

MAIN LOGIC:
1. call parent `ShowUI()`.
2. disable `#vha-ign-updatecartbutton`.
3. read shared globals from `window`.
4. if any coverage payload exists, call `VHA Store Pickup Reservation Service Sales Calc` `CoverageCheck`.
5. build `MapShed` coverage state from returned rows.
6. update mobile coverage statuses for 3G/4G/5G indoor/outdoor.
7. update fixed coverage display with preferred wholesaler, access technology, MAS, and location ID.
8. reveal the relevant result containers.

ERROR HANDLING:
- if required payload fields are missing, avoid throwing and keep UI sections hidden.

## Traceability note
Each pseudocode block is mapped to the exact current implementation file and symbol locations in the workspace.
