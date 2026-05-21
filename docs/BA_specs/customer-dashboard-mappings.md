---
feature: customer-dashboard
version: 1.0
generated_by: siebel-meta-agent
generated_at: 2026-05-19T10:29:46Z
status: draft
---

# Mapping: Customer Dashboard

## Purpose
This mapping links customer dashboard scenarios and pseudocode blocks to concrete code modules and symbols for BA validation and engineering handoff.

## Scenario Step to Code Mapping

| Scenario ID | Step | Code Mapping | Lifecycle Role | Status |
|---|---|---|---|---|
| S1 | Given dashboard opens | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - VHACustomerDashboardViewPR.prototype.Init | helper | verified |
| S1 | When ShowUI executes | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - VHACustomerDashboardViewPR.prototype.ShowUI | ShowUI | verified |
| S1 | Then contact and account blocks populate | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - VHA Customer Dashboard Process parsing and DOM writes | feature | verified |
| S2 | Given coverage UI is available | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - buildCoveragecheckUI | ShowUI | verified |
| S2 | When callback runs | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - VHACovergaeCheck and fCoverageCheck | feature | verified |
| S2 | Then status chips update | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - MapShed mapping and coverage selectors | feature | verified |
| S3 | Given account selectors exist | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - tab and dropdown setup in ShowUI and BindEvents | BindEvents | verified |
| S3 | When account changes | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - .vha-img-tabs-li and .accDropdown handlers | BindEvents | verified |
| S3 | Then related cards refresh | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - changeBillingAccountList and refresh helper chain | feature | verified |
| S4 | Given activity applet binds data | [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) - BindData | BindData | verified |
| S4 | When plus icon is clicked | [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) - plus-button handler and GetActivityDetails call | BindEvents/feature | verified |
| S4 | Then details or no-data rows appear | [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) - noData helper and detail row append | feature | verified |
| S5 | Given interaction tabs are present | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - recent interaction tab handlers | BindEvents | verified |
| S5 | When NBA refresh is requested | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - refreshbtnnbaoffer click | BindEvents | verified |
| S5 | Then NBA counters and pager adjust | [js/VHACustomerDashboardNBAOffersListAppletPR.js](js/VHACustomerDashboardNBAOffersListAppletPR.js) - BindData counter relocation logic | BindData | verified |
| S6 | Given action method starts | [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) - InvokeMethod pre-hook in Init | validation | verified |
| S6 | When workflow validation returns warning or error | [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) - PreInvokeMethod validation branches | validation | verified |
| S6 | Then operation continues or cancels | [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) - returnStructure flags | validation | verified |

## Pseudocode Block to Code Mapping

| Pseudocode Block | File | Symbol | Lifecycle Role | Status |
|---|---|---|---|---|
| View PM initialization | [js/VHACustomerDashboardViewPM.js](js/VHACustomerDashboardViewPM.js) | Init | helper | verified |
| View PM setup | [js/VHACustomerDashboardViewPM.js](js/VHACustomerDashboardViewPM.js) | Setup | helper | verified |
| Dashboard view init | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | VHACustomerDashboardViewPR.prototype.Init | helper | verified |
| Dashboard shell render | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | VHACustomerDashboardViewPR.prototype.ShowUI | ShowUI | verified |
| Post-bind data shaping | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | VHACustomerDashboardViewPR.prototype.BindData | BindData | verified |
| Event wiring | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | VHACustomerDashboardViewPR.prototype.BindEvents | BindEvents | verified |
| View cleanup | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | VHACustomerDashboardViewPR.prototype.EndLife | EndLife | verified |
| Coverage callback | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | VHACovergaeCheck and fCoverageCheck | feature | verified |
| Coverage UI scaffold | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | buildCoveragecheckUI | ShowUI | verified |
| Billing list refresh | [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) | changeBillingAccountList | feature | verified |
| Recent activities applet | [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) | BindData plus and minus handlers | BindData/BindEvents | verified |
| NBA offers applet | [js/VHACustomerDashboardNBAOffersListAppletPR.js](js/VHACustomerDashboardNBAOffersListAppletPR.js) | BindData | BindData | verified |
| Asset action gate | [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) | PreInvokeMethod | validation | verified |
| Parent IC loader | [js/VHADashboardCommon.js](js/VHADashboardCommon.js) | VHADasboardGetICProp | shared | verified |
| API switch resolver | [js/VHADashboardCommon.js](js/VHADashboardCommon.js) | VHADasboardGetAPICallConfiglist | shared | verified |
| Header card rendering | [js/VHADashboardAssetHeaderFormAppletPR.js](js/VHADashboardAssetHeaderFormAppletPR.js) | ShowUI and BindEvents | ShowUI/BindEvents | verified |
| Customer details card | [js/VHADashboardCustomerDetailsFormAppletPR.js](js/VHADashboardCustomerDetailsFormAppletPR.js) | ShowUI and VHADashboardCustomerDetailsIC | ShowUI/feature | needs-review |

## Dependency Context
- Customer Dashboard view PR orchestrates applet and helper interactions.
- Parent IC cache comes from dashboard common utility and is consumed by header and detail applets.
- Workflow calls include customer process, billing accounts, activity details, and validation processes.
- CSS selectors and card states are coordinated through [css/VHACustomerDashBrd.css](css/VHACustomerDashBrd.css).

## Verified vs Assumed
- Verified:
  - Main customer dashboard PR lifecycle methods exist and contain event and data orchestration.
  - Asset form PM pre-invoke validation controls upgrade and connect method execution.
  - Recent activities and NBA applet PR modules manage row counters and visibility states.
- needs-review:
  - [js/VHADashboardCustomerDetailsFormAppletPR.js](js/VHADashboardCustomerDetailsFormAppletPR.js) is minified, so fine-grained edge branch behavior should be validated during implementation.
  - Potential duplicate event registration risk in repeated BindData cycles.

## BA Review and Handoff Checks
- Happy-path and negative-path scenarios included.
- Step-level mappings exist for every scenario.
- Lifecycle role labels are present for all mapped symbols.
- Uncertain mappings and risks are marked needs-review.

## Change History
- v1.0 - generated by siebel-meta-agent at 2026-05-19T10:29:46Z
