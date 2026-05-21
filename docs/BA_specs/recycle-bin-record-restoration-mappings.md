---
feature: recycle-bin-record-restoration
version: 1.0
generated_by: siebel-meta-agent
generated_at: 2026-05-19T10:08:29Z
status: draft
---

# Mapping: Recycle Bin Record Restoration

## Purpose
This document provides explicit step-to-code and pseudocode-to-code traceability for BRD review and engineering handoff.

## Scenario Step to Code Mapping

| Scenario ID | Step | Code Mapping | Lifecycle Role | Status |
|---|---|---|---|---|
| S1 | Given user toggles Client_Select | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PreLeaveField | feature | verified |
| S1 | When DeleteRecord invoked | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PreInvokeMethod | feature | verified |
| S1 | Then completion set updated and refresh triggered | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - HandleDeleteNotification | feature | verified |
| S2 | Given deleted item shown | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel | feature | verified |
| S2 | When hover and click restore | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - ShowRestoreButton, HideRestoreButton, AddFromRecycleBin | BindEvents/helper/feature | verified |
| S2 | Then restore orchestration executes | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - OnClickRestore, PreInvokeMethod, PostWriteRecord | feature | verified |
| S3 | Given deleted row exists | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel | feature | verified |
| S3 | When NewRecord invoke denied | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - OnClickRestore | feature | verified |
| S3 | Then restore skipped | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - OnClickRestore guard | validation | needs-review |
| S4 | Given completion set has null holes | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) - PostWriteRecord | feature | verified |
| S4 | When refresh runs | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel | feature | verified |
| S4 | Then only non-null rows rendered | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) - RefreshCarousel if recordSet[i] | helper | verified |

## Pseudocode Block to Code Mapping

| Pseudocode Block | File | Symbol | Lifecycle Role | Status |
|---|---|---|---|---|
| PM Initialization | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | RecycleBinPModel.prototype.Init | helper | verified |
| PM Setup | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | RecycleBinPModel.prototype.Setup | helper | verified |
| Selection Field Filter | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | PreGetFormattedFieldValue | helper | verified |
| Selection Capture | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | PreLeaveField | feature | verified |
| Delete and Restore Interceptor | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | PreInvokeMethod | feature | verified |
| Delete Notification Handler | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | HandleDeleteNotification | feature | verified |
| Restore Finalization | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | PostWriteRecord | feature | verified |
| Restore Trigger | [js/recyclebinpmodel.js](js/recyclebinpmodel.js) | OnClickRestore | feature | verified |
| PR Init Binding | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | RecycleBinRenderer.prototype.Init | helper | verified |
| PR ShowUI Carousel Setup | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | RecycleBinRenderer.prototype.ShowUI | ShowUI | verified |
| PR BindEvents | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | RecycleBinRenderer.prototype.BindEvents | BindEvents | verified |
| PR BindData | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | RecycleBinRenderer.prototype.BindData | BindData | verified |
| PR EndLife Cleanup | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | RecycleBinRenderer.prototype.EndLife | EndLife | verified |
| Carousel Refresh | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | RefreshCarousel | feature | verified |
| Carousel Item Markup | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | GetCurrentCarouselItems | helper | verified |
| Hover Visibility Toggle | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | ShowRestoreButton and HideRestoreButton | helper | verified |
| Restore Click Dispatcher | [js/recyclebinrenderer.js](js/recyclebinrenderer.js) | AddFromRecycleBin | feature | verified |

## Dependency Context
- PM to PR event path: AddFromRecycleBin raises RESTORE to PM OnClickRestore.
- PM notification path: SWE_PROP_BC_NOTI_DELETE_RECORD routes through HandleDeleteNotification.
- PR data source: RefreshCarousel reads PM DeletionCompleteSet.

## Verified vs Assumed
- Verified from static code:
  - Lifecycle methods present in PR: ShowUI, BindData, BindEvents, EndLife.
  - PM tracks DeletionPendingSet, DeletionCompleteSet, restorationIndex, and ObjectsUnderDeletion.
  - Restore writes by iterating ListOfColumns and invoking LeaveField values before PostWriteRecord cleanup.
- Assumed or needs-review:
  - Mapping of OnClickRestore denial branch to explicit BA-facing user message is not present in static code.
  - Manifest registration consistency across all deployment bundles.

## BA Review and Handoff Checks
- Scenario coverage includes happy path plus negative and edge cases.
- Each scenario step has at least one symbol mapping.
- Function lifecycle roles are explicitly classified.
- Uncertain mappings are marked needs-review.

## Change History
- v1.0 - generated by siebel-meta-agent at 2026-05-19T10:08:29Z
