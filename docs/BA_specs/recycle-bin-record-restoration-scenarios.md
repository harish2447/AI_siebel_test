---
feature: recycle-bin-record-restoration
version: 1.0
generated_by: siebel-meta-agent
generated_at: 2026-05-19T10:08:29Z
status: draft
---

# Feature: Recycle Bin Record Restoration

## Summary
This BRD scenario set defines how users can select list rows for deletion, view deleted records in a recycle carousel, and restore deleted records back into the active list. The scope is limited to custom recycle bin PM/PR behavior and excludes backend schema or server workflow changes.

## Assumptions and Open Questions
- Assumption: The recycle bin applet is backed by list records where fields Name and Location are available for carousel rendering.
- Assumption: NewRecord plus WriteRecord during restoration is the intended Siebel-side create path.
- Open question: Should restore be blocked when required non-visible fields are missing from DeletionCompleteSet values.
- Open question: Whether multiple simultaneous deletion and restoration operations must be serialized across applets.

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
| Acceptance Criteria | Measurable done conditions (see section below) |
| Test Plan | Scenario IDs, test data, and environment requirements |
| Risks and Dependencies | Blockers, assumptions, and downstream impacts |
| Implementation Notes | Dev guidance and BA interpretation notes |

## Scenarios

### Scenario 1: Multi-select deletion queues and deletes selected rows
Given the user is on the recycle-enabled list applet and toggles Client_Select for one or more rows
When the user invokes DeleteRecord
Then each selected row is deleted, tracked in the completion set, and the recycle carousel refreshes

#### Notes
- Priority: High
- Related UI/Applet: Recycle-enabled list applet using custom PM/PR modules
- Data conditions: At least two selectable list rows with distinct Name values
- Lifecycle role: helper and feature logic in PM, BindEvents in PR
- Responsible module/file: [js/recyclebinpmodel.js](js/recyclebinpmodel.js)

#### Mappings
- Step: Given user toggles Client_Select -> Code: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PreLeaveField
- Step: When DeleteRecord is invoked -> Code: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PreInvokeMethod
- Step: Then deleted rows tracked and list refreshed -> Code: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - HandleDeleteNotification and RefreshList invocation

### Scenario 2: Hover reveals restore action and click restores selected deleted item
Given a deleted row exists in the recycle carousel
When the user hovers the carousel item and clicks restore
Then the PM receives RESTORE with item index and writes restored values back into a new record

#### Notes
- Priority: High
- Related UI/Applet: Recycle carousel rendered below list container
- Data conditions: At least one non-null entry in DeletionCompleteSet
- Lifecycle role: ShowUI and BindEvents in PR, feature logic in PM
- Responsible module/file: [js/recyclebinrenderer.js](js/recyclebinrenderer.js)

#### Mappings
- Step: Given deleted row appears in carousel -> Code: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel and GetCurrentCarouselItems
- Step: When user hovers and clicks restore -> Code: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - ShowRestoreButton, HideRestoreButton, AddFromRecycleBin
- Step: Then PM restores record by index -> Code: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - OnClickRestore, PreInvokeMethod for WriteRecord, PostWriteRecord

### Scenario 3: Negative path when user cannot create new record for restore
Given a deleted row exists in DeletionCompleteSet
When RESTORE is triggered but CanInvokeMethod NewRecord returns false
Then no restoration flow is executed and inRestoration remains unset

#### Notes
- Priority: Medium
- Related UI/Applet: Same recycle-enabled applet
- Risk type: state and authorization
- Lifecycle role: feature logic
- Responsible module/file: [js/recyclebinpmodel.js](js/recyclebinpmodel.js)

#### Mappings
- Step: Given deleted row exists -> Code: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel
- Step: When RESTORE triggers but cannot create -> Code: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - OnClickRestore
- Step: Then restoration is skipped -> Code: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - OnClickRestore guard condition

### Scenario 4: Edge path with null entries in deletion completion set
Given DeletionCompleteSet contains null holes from prior restores
When RefreshList is executed
Then only non-null records are rendered into carousel and item count excludes null entries

#### Notes
- Priority: Medium
- Related UI/Applet: Recycle carousel list
- Risk type: state and rendering
- Lifecycle role: helper in PR
- Responsible module/file: [js/recyclebinrenderer.js](js/recyclebinrenderer.js)

#### Mappings
- Step: Given completion set has nulls -> Code: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PostWriteRecord null assignment
- Step: When refresh executes -> Code: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel
- Step: Then only non-null records render -> Code: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel conditional recordSet check

## Acceptance Criteria
- Functional:
  - Selected rows are tracked in DeletionPendingSet and passed through deletion loop before InDeletion resets.
  - Successful delete notifications append source records to DeletionCompleteSet and trigger RefreshList.
  - Restore click propagates index to PM RESTORE event and reconstruction writes field values for list columns.
  - Carousel render includes only records with non-null payload.
- Non-functional:
  - RefreshCarousel remains linear to DeletionCompleteSet length and avoids unnecessary DOM writes for null entries.
  - Event handlers are attached once per lifecycle and removed in EndLife.
- Out of scope:
  - Server-side transaction semantics for delete and restore persistence.
  - Additional restore validation beyond existing NewRecord invoke guard.

## Coverage Checklist
- Happy path covered
- Key negative paths covered
- Step-level code mappings included
- Uncertain mappings marked as needs-review

## Change History
- v1.0 - generated by siebel-meta-agent at 2026-05-19T10:08:29Z
