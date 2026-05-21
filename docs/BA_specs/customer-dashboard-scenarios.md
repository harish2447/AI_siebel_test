---
feature: customer-dashboard
version: 1.0
generated_by: siebel-meta-agent
generated_at: 2026-05-19T10:29:46Z
status: draft
---

# Feature: Customer Dashboard

## Summary
This BRD defines Customer Dashboard behavior for contact and account overview, coverage check visualization, account switching, recent interactions including NBA offers, and guided action navigation. The scope is Siebel Open UI client behavior and workflow call orchestration used by dashboard modules.

## Assumptions and Open Questions
- Assumption: VHA Customer Dashboard View is the active runtime view for this feature.
- Assumption: VHADashboardParentIC is available or can be fetched through dashboard common utility during module startup.
- Open question: How frequently coverage and interaction cards should auto-refresh without manual trigger.
- Open question: Whether all action menu entries should be role-filtered or only limited-user constrained actions.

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

### Scenario 1: Dashboard initialization renders contact overview and account context
Given the user opens Customer Dashboard view
When view Init and ShowUI run
Then contact, account, action controls, and dashboard card placeholders are initialized using workflow and profile data

#### Notes
- Priority: High
- Related UI/Applet: Customer Dashboard View and Asset Form applet container
- Data conditions: VHA Cotact Primary Id and account profile attributes are available
- Lifecycle role: Init and ShowUI
- Responsible module/file: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js)

#### Mappings
- Step: Given dashboard is opened -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - constructor and Init
- Step: When ShowUI runs -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - VHACustomerDashboardViewPR.prototype.ShowUI
- Step: Then contact and account context appears -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - workflow call VHA Customer Dashboard Process and DOM population

### Scenario 2: Coverage check updates mobile and fixed indicators for selected address
Given an address response is available in the dashboard coverage flow
When GetURL post proxy callback triggers coverage processing
Then mobile and fixed coverage badges are updated for 3G, 4G, 5G, and 5G NSA states

#### Notes
- Priority: High
- Related UI/Applet: Address lookup and coverage card in dashboard
- Data conditions: latitude and longitude available from address response
- Lifecycle role: feature and helper
- Responsible module/file: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js)

#### Mappings
- Step: Given address exists -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - buildCoveragecheckUI and search flow helpers
- Step: When callback executes -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - VHACovergaeCheck and fCoverageCheck
- Step: Then statuses are rendered -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - MapShed state and coverage DOM updates

### Scenario 3: Account selection changes customer detail, billing list, and dashboard cards
Given the contact has multiple linked customer accounts
When user clicks account tab or selects account from dropdown
Then selected account context drives detail refresh, billing account list refresh, and role-based action handling

#### Notes
- Priority: High
- Related UI/Applet: Account tabs and billing selector
- Data conditions: account row ids and contact roles are present
- Lifecycle role: BindEvents and feature
- Responsible module/file: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js)

#### Mappings
- Step: Given account tabs exist -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - account tab and dropdown setup
- Step: When account changes -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - BindEvents handlers for .vha-img-tabs-li and .accDropdown
- Step: Then dependent cards refresh -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - changeBillingAccountList, recentIntractions, limiteduser, overdueAccountvalidation

### Scenario 4: Recent activities card supports no-data behavior and inline show-more details
Given recent activities applet is bound to dashboard
When BindData runs and user expands an activity row
Then no-data fallback is shown when empty, and expanded row details load via activity details workflow when data exists

#### Notes
- Priority: High
- Related UI/Applet: Recent activities applet card
- Data conditions: activity applet record set and selected activity id
- Lifecycle role: BindData and BindEvents
- Responsible module/file: [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js)

#### Mappings
- Step: Given applet binding happens -> Code: [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) - BindData
- Step: When expand is clicked -> Code: [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) - plus-button and minus-button click handlers
- Step: Then details or no-data UI appears -> Code: [js/VHACustomerDashboardRecentActivitiesListAppletPR.js](js/VHACustomerDashboardRecentActivitiesListAppletPR.js) - noData helper and GetActivityDetails workflow call

### Scenario 5: NBA interactions tab and offer list visibility toggles correctly
Given the user has access to NBA interactions
When user switches between retail interactions and NBA tabs or refreshes offers
Then only the active section is visible and row counter and pagination state are synchronized

#### Notes
- Priority: Medium
- Related UI/Applet: Recent interactions and NBA offers sections
- Data conditions: NBA applet recordset and retrieve control are available
- Lifecycle role: BindEvents and BindData
- Responsible module/file: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js)

#### Mappings
- Step: Given tabs are visible -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - BindEvents handlers for .vha-img-recentInttabs and .vha-img-recentInttabsnba
- Step: When refresh is triggered -> Code: [js/VHACustomerDashboardViewPR.js](js/VHACustomerDashboardViewPR.js) - refreshbtnnbaoffer click handler
- Step: Then offer counters are managed -> Code: [js/VHACustomerDashboardNBAOffersListAppletPR.js](js/VHACustomerDashboardNBAOffersListAppletPR.js) - BindData row counter relocation logic

### Scenario 6: Asset-level actions enforce dashboard validation before upgrade flows
Given user initiates upgrade or connect methods from customer dashboard asset applet
When PM pre-invoke validation runs against asset id
Then warning and error outcomes gate operation continuation and set return flags accordingly

#### Notes
- Priority: High
- Related UI/Applet: Customer Dashboard Asset Form Applet
- Risk type: validation and compliance
- Lifecycle role: validation
- Responsible module/file: [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js)

#### Mappings
- Step: Given action method is invoked -> Code: [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) - AddMethod InvokeMethod hook in Init
- Step: When validation workflow executes -> Code: [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) - PreInvokeMethod and VerifyVISAExpiryNative invocation
- Step: Then operation continues or cancels -> Code: [js/VHACustomerDashboardAssetFormAppletPM.js](js/VHACustomerDashboardAssetFormAppletPM.js) - returnStructure ContinueOperation and CancelOperation branches

## Acceptance Criteria
- Functional:
  - Dashboard initial load resolves contact and account context and populates key cards.
  - Coverage card reflects workflow response states for both mobile and fixed indicators.
  - Account switch updates dependent data blocks without full view reload.
  - Recent activities support both no-data and expanded-detail states.
  - NBA tab switching and refresh controls maintain correct display state and counters.
  - Upgrade or connect actions are blocked when dashboard validation returns blocking errors.
- Non-functional:
  - Dashboard remains responsive during async refresh actions and workflow calls.
  - Event binding should avoid duplicate handlers across repeated bind cycles.
- Out of scope:
  - Backend workflow implementation details and EAI schema redesign.
  - UI theme overhaul beyond existing dashboard CSS and selector structure.

## Coverage Checklist
- Happy path covered
- Key negative paths covered
- Step-level code mappings included
- Uncertain mappings marked as needs-review

## Change History
- v1.0 - generated by siebel-meta-agent at 2026-05-19T10:29:46Z
