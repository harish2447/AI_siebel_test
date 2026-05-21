---
feature: customer-dashboard
version: 1.0
generated_by: siebel-meta-agent
generated_at: 2026-05-19T10:29:46Z
status: draft
---

# Pseudocode: Customer Dashboard

## Overview
Customer Dashboard orchestrates contact-level and account-level visibility in one view, combining profile data, recent interactions, coverage checks, and guided actions. The feature relies on one view PR with multiple applet PR and PM modules and shared dashboard utility functions.

## Current State
- View PR initializes role and responsibility checks, profile attributes, and dashboard UI shell.
- Coverage check UI is built dynamically and updated from workflow service response.
- Recent activity and NBA applets add no-data messaging and row-count handling.
- Asset form PM validates upgrade and connect actions through pre-invoke workflow calls.

## Desired Behavior
- Dashboard should always render consistent context for selected account.
- Interactions, billing, and activity cards should refresh predictably on account switch.
- Coverage indicators should map to workflow response without stale state.
- Validation gates should prevent blocked actions while preserving user guidance.

## Siebel Mapping
- View PR: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js)
- View PM: [js/VHACustomerDashboardViewPM.js](js/VHACustomerDashboardViewPM.js)
- Asset action PM: [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js)
- Shared common utility: [js/VHADashboardCommon.js](js/VHADashboardCommon.js)
- Activity applet PR: [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js)
- NBA applet PR: [js/VHACustomerDashboardNBAOffersListAppletPR.js](js/VHACustomerDashboardNBAOffersListAppletPR.js)
- Asset header PR: [js/VHADashboardAssetHeaderFormAppletPR.js](js/VHADashboardAssetHeaderFormAppletPR.js)
- Customer detail PR: [js/VHADashboardCustomerDetailsFormAppletPR.js](js/VHADashboardCustomerDetailsFormAppletPR.js)
- Styling: [css/VHACustomerDashBrd.css](css/VHACustomerDashBrd.css)

## Open UI Design
- Main orchestration occurs in ViewPR lifecycle methods Init, ShowUI, BindData, BindEvents, EndLife.
- Applet PR modules encapsulate card-level rendering and interactions.
- Applet PM module enforces pre-invoke validation for actionable methods.
- Shared utility maintains parent integration component and API toggle constants.

## Manifest Plan
- No new files required for BRD output.
- needs-review: verify whether minified dashboard applet PR files are loaded ahead of non-minified alternates in all channels.

## Functional Rules
- Account context drives billing list, activity feed, and limited-user behavior.
- Coverage check requires valid geolocation data from address payload.
- NBA and retail interaction tabs are mutually exclusive in display state.
- Upgrade and connect actions must pass pre-invoke validation checks.

## Non-Functional Rules
- Dynamic append and event handlers should not create duplicate UI nodes on repeated BindData.
- Card rendering should degrade gracefully when applet recordsets are empty.
- Dashboard utility constants should be reset in lifecycle cleanup paths where applicable.

## Acceptance Criteria
- AC1: Customer dashboard load displays contact, account, and card-level sections.
- AC2: Coverage check maps response flags into UI status chips for mobile and fixed.
- AC3: Account switch updates card content and billing selector.
- AC4: Recent activities card supports both no-data and show-more detail states.
- AC5: NBA interaction visibility toggles and counters remain coherent after refresh.
- AC6: Pre-invoke validation blocks ineligible action execution and sets return flags.

## Test Plan
- Scenario set S1 to S6 from scenarios document.
- Include one contact with multiple accounts and one with limited user role.
- Include at least one account with no activities and one with activities.
- Include positive and negative outputs from upgrade validation workflow.

## Risks and Dependencies
- Risk: minified applet PR modules reduce observability of branch behavior.
- Risk: heavy DOM mutation in BindData can duplicate controls across refresh cycles.
- Dependency: VF BS Process Manager and Workflow Process Manager responses.
- Dependency: profile attributes such as VHADashboardAssetId and VHA Cotact Primary Id.

## Implementation Notes
- Keep orchestration thin in ViewPR and move reusable UI transforms into helpers where possible.
- Preserve superclass lifecycle calls and current event wiring semantics.
- Add defensive checks before applet map access where view context may vary.

## Function Classification and Behavior Extraction

## Function: VHACustomerDashboardViewPM.prototype.Init
- Lifecycle Role: helper
- User actions supported: initializes view PM state.
- UI states changed: none.
- Data dependencies: framework lifecycle only.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/VHACustomerDashboardViewPM.js](js/VHACustomerDashboardViewPM.js) - Init

## Function: VHACustomerDashboardViewPM.prototype.Setup
- Lifecycle Role: helper
- User actions supported: base setup extension point.
- UI states changed: none.
- Data dependencies: propSet from framework.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/VHACustomerDashboardViewPM.js](js/VHACustomerDashboardViewPM.js) - Setup

## Function: VHACustomerDashboardViewPR.prototype.Init
- Lifecycle Role: helper
- User actions supported: preps role checks, profile context, and initial workflow fetch.
- UI states changed: initial labels and setup flags.
- Data dependencies: VHA profile attrs and customer dashboard process outputs.
- Selectors used: multiple dashboard root selectors.
- Repeated logic: account and linked-contact loops.
- Mode-based conditions: user type and responsibility branches.
- Validation rules: disables launch actions when access checks fail.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - Init

## Function: VHACustomerDashboardViewPR.prototype.ShowUI
- Lifecycle Role: ShowUI
- User actions supported: renders top-level dropdown actions and dashboard shell controls.
- UI states changed: applet hide and show states, action menu insertion, static headings.
- Data dependencies: applet map and org workflow response.
- Selectors used: #VHAAssetDashBoard and .vha-img-* selectors.
- Repeated logic: visibility toggles and action setup.
- Mode-based conditions: organization-specific action filtering.
- Validation rules: guards for missing reference elements.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - ShowUI

## Function: VHACustomerDashboardViewPR.prototype.BindData
- Lifecycle Role: BindData
- User actions supported: card body updates after data bind and refresh action setup.
- UI states changed: counter placement, no-data placeholders, credit check section injection.
- Data dependencies: applet recordsets and row counter text.
- Selectors used: table summary selectors and .vha-img-applet* containers.
- Repeated logic: row counter relocation and visibility handling.
- Mode-based conditions: NBA and public note branches.
- Validation rules: hides controls when no records.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - BindData

## Function: VHACustomerDashboardViewPR.prototype.BindEvents
- Lifecycle Role: BindEvents
- User actions supported: account tab click, account dropdown change, refresh, linked contact navigation, NBA toggle.
- UI states changed: active tab classes, content section visibility, loading state.
- Data dependencies: selected row id and contact role attributes.
- Selectors used: .vha-img-tabs-li, .accDropdown, .refreshbtn, .vha-img-recentInttabs, .vha-img-recentInttabsnba.
- Repeated logic: account-dependent refresh chain.
- Mode-based conditions: drilldown account preselection branch.
- Validation rules: prevents default on navigation links where custom flows apply.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - BindEvents

## Function: VHACustomerDashboardViewPR.prototype.EndLife
- Lifecycle Role: EndLife
- User actions supported: none.
- UI states changed: lifecycle cleanup via superclass.
- Data dependencies: none explicit.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - EndLife

## Function: VHACovergaeCheck and fCoverageCheck
- Lifecycle Role: feature
- User actions supported: address coverage evaluation and UI status updates.
- UI states changed: coverage badges and status labels.
- Data dependencies: address geometry and coverage workflow response arrays.
- Selectors used: #vha-sc-3G-IO, #vha-sc-4G-IO, #vha-sc-5G-O, #vha-sc-5GNSA-NC and fixed equivalents.
- Repeated logic: site and property mapping into MapShed.
- Mode-based conditions: mobile versus home internet site branches.
- Validation rules: requires non-empty response and coordinate values.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - VHACovergaeCheck and fCoverageCheck

## Function: buildCoveragecheckUI
- Lifecycle Role: ShowUI
- User actions supported: builds static coverage card scaffold for later status updates.
- UI states changed: appends coverage markup into dashboard applet.
- Data dependencies: none external.
- Selectors used: .vha-img-applet2.
- Repeated logic: static HTML append.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - buildCoveragecheckUI

## Function: changeBillingAccountList
- Lifecycle Role: feature
- User actions supported: populates billing account dropdown from selected account.
- UI states changed: billing selection options and related container visibility.
- Data dependencies: GetBillingAccounts workflow outputs.
- Selectors used: #billingAccounts and billing containers.
- Repeated logic: list split and append pattern.
- Mode-based conditions: one versus multiple billing account branches.
- Validation rules: handles empty billing list safely.
- Code mapping: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - changeBillingAccountList

## Function: VHACustomerDashboardRecentActivitiesListAppletPR lifecycle
- Lifecycle Role: ShowUI, BindData, BindEvents, EndLife
- User actions supported: recent activities rendering, no-data fallback, expand and collapse details.
- UI states changed: row counter and pagination arrangement, show-more rows, detail panels.
- Data dependencies: activity applet recordset and activity details workflow output.
- Selectors used: table summary Recent activities and td aria-roledescription Expand.
- Repeated logic: noData helper for multiple applets.
- Mode-based conditions: empty versus populated list.
- Validation rules: prevents duplicate plus and minus controls.
- Code mapping: [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) - BindData and handlers

## Function: VHACustomerDashboardNBAOffersListAppletPR lifecycle
- Lifecycle Role: ShowUI, BindData, BindEvents, EndLife
- User actions supported: refresh-time row counter and pagination synchronization for NBA applet.
- UI states changed: counter relocation and pager visibility.
- Data dependencies: NBA recordset length and row counter text.
- Selectors used: .vha-img-applet5 and applet full id container.
- Repeated logic: repeated row counter management block.
- Mode-based conditions: no-record and partial-record branches.
- Validation rules: hides pager when no records.
- Code mapping: [js/VHACustomerDashboardNBAOffersListAppletPR.js](js/VHACustomerDashboardNBAOffersListAppletPR.js) - BindData

## Function: PreInvokeMethod in customer dashboard asset PM
- Lifecycle Role: validation
- User actions supported: validates upgrade and connect invocation requests.
- UI states changed: warning and error dialogs, cancellation flags.
- Data dependencies: active asset header id and verification workflow output.
- Selectors used: none directly.
- Repeated logic: method name gating for upgrade-related invocations.
- Mode-based conditions: warning, error, or pass-through outcomes.
- Validation rules: blocks operation on error and user-declined warnings.
- Code mapping: [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) - PreInvokeMethod

## Function: VHADashboardCommon.VHADasboardGetICProp
- Lifecycle Role: shared
- User actions supported: none directly, shared data preload for dashboard cards.
- UI states changed: none.
- Data dependencies: profile attrs VHADashboardAssetId and VHADashboardPaymentMethod.
- Selectors used: none.
- Repeated logic: IO selection by payment method.
- Mode-based conditions: Postpay, Prepay, NBN output IO branch.
- Validation rules: none explicit.
- Code mapping: [js/VHADashboardCommon.js](js/VHADashboardCommon.js) - VHADasboardGetICProp

## Function: VHADashboardCommon.VHADasboardGetAPICallConfiglist
- Lifecycle Role: shared
- User actions supported: none directly.
- UI states changed: none.
- Data dependencies: active view and configuration list values.
- Selectors used: none.
- Repeated logic: view-specific config query.
- Mode-based conditions: Postpay, Prepay, NBN config branch.
- Validation rules: none.
- Code mapping: [js/VHADashboardCommon.js](js/VHADashboardCommon.js) - VHADasboardGetAPICallConfiglist

## Data Flows and Dependencies
- Reads from: profile attributes, dashboard parent integration component, applet recordsets.
- Writes to: dashboard card DOM, app-level constants, workflow input property sets.
- Calls: Workflow Process Manager, VF BS Process Manager, task and goto view services.
- Events raised: jQuery click, change, keyup, plus custom applet interactions.

## Failure and Edge Cases
- Empty applet recordsets should render no-data placeholders without broken pagination.
- Missing dashboard parent IC should trigger common utility fallback fetch.
- Coverage check should ignore empty response payloads.
- needs-review: duplicated event registration risk due repeated BindData append blocks.

## Code Splitting Guidance

| Function | Lifecycle Role | Target File |
|---|---|---|
| View shell render and setup | ShowUI | js/customer-dashboard/dom.js |
| Account and tab event handlers | BindEvents | js/customer-dashboard/events.js |
| Coverage map evaluation | feature | js/customer-dashboard/feature/coverage.js |
| Billing account and account context updates | feature | js/customer-dashboard/feature/account-context.js |
| Upgrade and connect validation gate | validation | js/customer-dashboard/validation/action-gate.js |
| Parent IC and config lookup | shared | js/customer-dashboard/shared/dashboard-common.js |

Dependency extraction order:
1. Constants
2. Pure helpers
3. Event handlers
4. Feature modules
5. Main view PR shell

Rules:
- Preserve superclass lifecycle calls in PR and PM classes.
- Keep lifecycle order ShowUI then BindData then BindEvents then EndLife.
- Avoid circular references between applet-level modules and shared common utilities.

## Coverage Checklist
- Each function block maps to real file and symbol references
- Side effects and dependencies are listed
- Error and validation paths are represented
- Assumptions and unresolved gaps are marked

## Change History
- v1.0 - generated by siebel-meta-agent at 2026-05-19T10:29:46Z
