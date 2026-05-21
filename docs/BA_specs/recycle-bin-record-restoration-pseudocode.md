---
feature: recycle-bin-record-restoration
version: 1.0
generated_by: siebel-meta-agent
generated_at: 2026-05-19T10:08:29Z
status: draft
---

# Pseudocode: Recycle Bin Record Restoration

## Overview
The feature supports soft-deletion UX by allowing users to select rows, execute deletion, visualize deleted entries in a carousel, and restore an entry back to the active list. It is implemented through a custom Presentation Model and Physical Renderer pair dedicated to recycle bin behavior.

## Current State
- PM initializes deletion and restoration state containers.
- Deletion selection is captured via synthetic Client_Select control handling.
- DeleteRecord interception loops selected rows and invokes native delete.
- Delete notifications append deleted records to DeletionCompleteSet.
- PR renders DeletionCompleteSet into a jCarousel container and binds hover/click restore actions.

## Desired Behavior
- User-selected rows should be deleted in a predictable sequence without deleting unselected rows.
- Recycle carousel should always reflect the latest DeletionCompleteSet state.
- Restore should be index-accurate and should rebuild record fields via WriteRecord path.
- Null or already-restored entries should not display in the carousel.

## Siebel Mapping
- Applet type: custom list applet renderer extension.
- PM module: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) symbol SiebelAppFacade.RecycleBinPModel.
- PR module: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) symbol SiebelAppFacade.RecycleBinRenderer.
- Framework dependencies:
  - SiebelAppFacade.ListPresentationModel
  - SiebelAppFacade.JQGridRenderer
  - SWE_PROP_BC_NOTI_DELETE_RECORD notification hook

## Open UI Design
- PM lifecycle:
  - Init configures state properties and event/notification bindings.
  - Setup injects Client_Select control metadata into list column registry.
  - Helper methods mediate formatted value, leave-field handling, invoke interception, and post-write cleanup.
- PR lifecycle:
  - ShowUI creates recycle carousel container.
  - BindEvents wires hover and click handlers on carousel items.
  - EndLife detaches delegated handlers and clears local lists.

## Manifest Plan
- No new file creation required for baseline behavior documentation.
- Existing modules referenced:
  - [js/recyclebinpmodel.js](js/recyclebinpmodel.js)
  - [js/recyclebinrenderer.js](js/recyclebinrenderer.js)
- needs-review: confirm manifest registration names match module IDs in all environments.

## Functional Rules
- Client_Select is non-persistent UI selection and should not write field values directly.
- DeleteRecord interception runs only when InDeletion is false.
- Restore action depends on CanInvokeMethod NewRecord.
- After successful restore write, corresponding DeletionCompleteSet index is nulled and UI is refreshed.

## Non-Functional Rules
- Rendering cost should scale with completion set size using single pass iteration.
- Delegated event handlers must be cleaned up in EndLife.
- Avoid mutation of list columns beyond setup-time synthetic control insertion.

## Acceptance Criteria
- AC1: Selection state maps to DeletionPendingSet accurately for checked and unchecked rows.
- AC2: Delete interception triggers deletion only for selected rows and resets state after loop.
- AC3: Delete notifications populate DeletionCompleteSet and refresh carousel.
- AC4: Restore click sends correct index and writes field values from stored record.
- AC5: Restored entries become non-rendered by nulling completion slot.

## Test Plan
- Scenario IDs: S1-S4 from scenario artifact.
- Data: minimum three list rows, one restore-eligible deleted row, one null slot case.
- Environment: Siebel Open UI client with jCarousel dependency loaded.
- Validation:
  - Inspect PM properties before and after delete and restore events.
  - Confirm DOM updates for recycle carousel item count.

## Risks and Dependencies
- Risk: repeated delete invocation can overlap if InDeletion toggling is bypassed by external flows.
- Risk: restoration relies on ListOfColumns and field name alignment; schema drift can break writes.
- Dependency: BC delete notification payload must provide active row property.
- needs-review: behavior when user changes active row during batch delete loop.

## Implementation Notes
- Keep PM orchestration in lifecycle and offload validation/formatting to helper modules if refactoring.
- Maintain superclass calls in Init, Setup, ShowUI, BindEvents, EndLife.
- Preserve existing RESTORE event contract between PR and PM.

## Function Classification and Behavior Extraction

## Function: Init in RecycleBinPModel
- Lifecycle Role: helper
- User actions supported: initializes delete and restore feature state prior to user actions.
- UI states changed: indirect via RefreshList method availability.
- Data dependencies: constants, PM state properties, notification names.
- Selectors used: none.
- Repeated logic: state property registration.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - RecycleBinPModel.prototype.Init

## Function: Setup in RecycleBinPModel
- Lifecycle Role: helper
- User actions supported: enables Client_Select checkbox control in list metadata.
- UI states changed: list column control map.
- Data dependencies: GetListOfColumns and applet control instance.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - RecycleBinPModel.prototype.Setup

## Function: PreGetFormattedFieldValue
- Lifecycle Role: helper
- User actions supported: suppresses display output for synthetic selection column.
- UI states changed: rendered value for Client_Select.
- Data dependencies: control name.
- Selectors used: none.
- Repeated logic: name-check pattern shared with PreLeaveField.
- Mode-based conditions: per-control branch.
- Validation rules: control must be Client_Select.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PreGetFormattedFieldValue

## Function: PreLeaveField
- Lifecycle Role: feature
- User actions supported: checkbox toggle for row inclusion/exclusion in deletion set.
- UI states changed: active control reset and selection state cancellation.
- Data dependencies: GetSelection, GetRecordSet, DeletionPendingSet.
- Selectors used: none.
- Repeated logic: control name guard.
- Mode-based conditions: value equals Y branch.
- Validation rules: only Client_Select should update pending set.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PreLeaveField

## Function: PreInvokeMethod
- Lifecycle Role: feature
- User actions supported: handles DeleteRecord batch behavior and restoration write prefill.
- UI states changed: active row, inRestoration mode, InDeletion mode.
- Data dependencies: DeletionPendingSet, DeletionCompleteSet, ListOfColumns, GetControls.
- Selectors used: none.
- Repeated logic: method-name branching.
- Mode-based conditions: DeleteRecord branch and WriteRecord plus inRestoration branch.
- Validation rules: delete only when not already in deletion mode.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PreInvokeMethod

## Function: HandleDeleteNotification
- Lifecycle Role: feature
- User actions supported: post-delete reconciliation into completion list.
- UI states changed: refresh trigger.
- Data dependencies: SWE_PROP_BC_NOTI_ACTIVE_ROW, ObjectsUnderDeletion, selection index.
- Selectors used: none.
- Repeated logic: active-row equality check.
- Mode-based conditions: requires non-empty ObjectsUnderDeletion.
- Validation rules: row must match active selection and non-null deletion payload.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - HandleDeleteNotification

## Function: PostWriteRecord
- Lifecycle Role: feature
- User actions supported: finalize restore workflow.
- UI states changed: nulls restored record slot and refreshes list.
- Data dependencies: inRestoration flag, restorationIndex.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: executes only in restoration mode.
- Validation rules: restoration mode must be true.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PostWriteRecord

## Function: OnClickRestore
- Lifecycle Role: feature
- User actions supported: restore action initiation from PR event.
- UI states changed: inRestoration true and restorationIndex set.
- Data dependencies: CanInvokeMethod NewRecord and InvokeMethod sequence.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: guarded by NewRecord capability.
- Validation rules: NewRecord must be invocable.
- Code mapping: [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - OnClickRestore

## Function: Init in RecycleBinRenderer
- Lifecycle Role: helper
- User actions supported: binds PM RefreshList event.
- UI states changed: none directly.
- Data dependencies: PM binding contract.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RecycleBinRenderer.prototype.Init

## Function: ShowUI in RecycleBinRenderer
- Lifecycle Role: ShowUI
- User actions supported: prepares recycle carousel DOM container.
- UI states changed: adds carousel markup and class styling.
- Data dependencies: full applet id.
- Selectors used: #s_<fullId>_div and generated recycle id.
- Repeated logic: id composition pattern reused by BindEvents and EndLife.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RecycleBinRenderer.prototype.ShowUI

## Function: BindEvents in RecycleBinRenderer
- Lifecycle Role: BindEvents
- User actions supported: hover show/hide and restore click.
- UI states changed: visibility of restore anchor.
- Data dependencies: full applet id and delegated container parent.
- Selectors used: div.siebui-carousel-item and a.siebui-citem-add.
- Repeated logic: delegated event chain on same root.
- Mode-based conditions: none.
- Validation rules: currentTarget existence checks in handlers.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RecycleBinRenderer.prototype.BindEvents

## Function: BindData in RecycleBinRenderer
- Lifecycle Role: BindData
- User actions supported: delegates base behavior only.
- UI states changed: framework-driven data binding.
- Data dependencies: inherited renderer inputs.
- Selectors used: none.
- Repeated logic: none.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RecycleBinRenderer.prototype.BindData

## Function: EndLife in RecycleBinRenderer
- Lifecycle Role: EndLife
- User actions supported: none.
- UI states changed: removes delegated handlers and clears local columns.
- Data dependencies: full applet id.
- Selectors used: #s_<fullId>_div parent.
- Repeated logic: id composition pattern.
- Mode-based conditions: none.
- Validation rules: none.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RecycleBinRenderer.prototype.EndLife

## Function: RefreshCarousel
- Lifecycle Role: feature
- User actions supported: refreshes deleted-item display after delete and restore flows.
- UI states changed: carousel item list and count, restore button default hidden state.
- Data dependencies: DeletionCompleteSet and jCarousel API.
- Selectors used: #s_<fullId>_div_recycle and a.siebui-citem-add.
- Repeated logic: non-null record filtering.
- Mode-based conditions: renders only for truthy record entries.
- Validation rules: none explicit.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel

## Function: GetCurrentCarouselItems
- Lifecycle Role: helper
- User actions supported: none directly.
- UI states changed: generates markup for one carousel item.
- Data dependencies: record object and configured listOfCols.
- Selectors used: emits siebui-carousel-item and siebui-citem-add classes.
- Repeated logic: iterates configured display fields.
- Mode-based conditions: includes only fields present in record.
- Validation rules: list item key must be string and field must exist.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - GetCurrentCarouselItems

## Function: ShowRestoreButton and HideRestoreButton
- Lifecycle Role: helper
- User actions supported: hover response.
- UI states changed: toggles restore anchor visibility.
- Data dependencies: event currentTarget.
- Selectors used: child selector a.siebui-citem-add.
- Repeated logic: mirror show/hide behavior.
- Mode-based conditions: executes only with valid event target.
- Validation rules: event and currentTarget checks.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - ShowRestoreButton and HideRestoreButton

## Function: AddFromRecycleBin
- Lifecycle Role: feature
- User actions supported: restore click event dispatch to PM.
- UI states changed: triggers PM control event path.
- Data dependencies: PM instance from event context, data-index attribute.
- Selectors used: parent item data-index.
- Repeated logic: event target guard.
- Mode-based conditions: none.
- Validation rules: event and currentTarget must be present.
- Code mapping: [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - AddFromRecycleBin

## Data Flows and Dependencies
- Reads from: DeletionPendingSet, DeletionCompleteSet, ObjectsUnderDeletion, ListOfColumns, GetRecordSet.
- Writes to: PM state properties, carousel DOM, inRestoration and InDeletion flags.
- Calls:
  - PM InvokeMethod DeleteRecord, NewRecord, WriteRecord
  - PR jCarousel reset, add, size
- Events raised: RESTORE control event, RefreshList PM binding

## Failure and Edge Cases
- Attempted restore without NewRecord invoke capability.
- Null records in completion set after restore.
- needs-review: stale index in restore click if carousel order diverges from underlying set.
- needs-review: race between delete notification and selection change.

## Code Splitting Guidance

| Function | Lifecycle Role | Target File |
|---|---|---|
| RecycleBinRenderer.prototype.ShowUI | ShowUI | js/recyclebin/dom.js |
| RecycleBinRenderer.prototype.BindEvents | BindEvents | js/recyclebin/events.js |
| RecycleBinRenderer.prototype.EndLife | EndLife | js/recyclebin/events.js |
| RefreshCarousel | feature | js/recyclebin/feature/recycle-carousel.js |
| GetCurrentCarouselItems | helper | js/recyclebin/shared/utils.js |
| ShowRestoreButton, HideRestoreButton | helper | js/recyclebin/events.js |
| AddFromRecycleBin | feature | js/recyclebin/feature/restore-dispatch.js |
| PreInvokeMethod | feature | js/recyclebin/feature/delete-restore-orchestration.js |
| PreLeaveField | validation | js/recyclebin/validation/selection-validation.js |
| HandleDeleteNotification | feature | js/recyclebin/feature/delete-notification.js |

Dependency extraction order:
1. Constants
2. Pure helper functions
3. Event handlers
4. Feature logic
5. Main PR shell orchestration only

Rules:
- Avoid circular dependencies between feature and events modules.
- Preserve superclass calls in lifecycle methods.
- Maintain lifecycle execution order ShowUI then BindData then BindEvents then EndLife.

## Coverage Checklist
- Each function block maps to at least one real file and symbol
- Side effects and events are identified
- Error paths are documented
- Assumptions are explicit

## Change History
- v1.0 - generated by siebel-meta-agent at 2026-05-19T10:08:29Z
