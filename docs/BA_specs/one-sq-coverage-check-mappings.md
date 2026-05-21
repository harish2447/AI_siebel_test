---
feature: one-sq-coverage-check
version: 1.1
generated_by: GitHub Copilot (Raptor mini Preview)
generated_at: 2026-05-21T00:00:00Z
status: draft
---

# Mapping: One SQ coverage check

## Scenario step to code mapping

| Scenario | Step | Code mapping | Lifecycle role | Status |
|---|---|---|---|---|
| Initialize context | load recommendations view and reset globals | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1) | helper | verified |
| Initialize context | initialize coverage and recommendation controls | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L49) | ShowUI | verified |
| New address prepare | select new-address path | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L315) | BindEvents | verified |
| New address prepare | trigger one-sq helper | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L933) | feature helper | verified |
| New address prepare | invoke VHAOneSQRESTAPI | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1029) | feature | verified |
| Existing address prepare | existing address dropdown change | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L315) | BindEvents | verified |
| Existing address prepare | existingAddressPSMACall implementation | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2224) | feature helper | verified |
| Existing address prepare | invoke fixed-network One SQ call | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2271) | feature | verified |
| Prepare coverage click | capture intent workflow | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1809) | BindEvents | verified |
| Prepare coverage click | show prepared confirmation | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1827) | BindEvents | verified |
| Prepare coverage click | show failure message | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1853) | validation | verified |
| Prepare coverage click | disable coverage button after click | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1859) | validation | verified |
| Recommendation gate | enable recommendations after prepare | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2208) | validation helper | verified |
| Coverage render | coverage applet ShowUI | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L64) | ShowUI | verified |
| Coverage render | determine coverage payload source | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L69) | ShowUI | verified |
| Coverage render | execute CoverageCheck process | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L76) | feature | verified |
| Coverage render | map mobile coverage statuses | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L105) | feature | verified |
| Coverage render | map One SQ fixed details | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L289) | feature | verified |
| Coverage applet events | expand/collapse coverage results | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L386) | BindEvents | verified |

## Pseudocode block to symbol mapping

| Pseudocode block | File | Symbol | Lifecycle role | Status |
|---|---|---|---|---|
| Initialize recommendations view | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L49) | `VHARecommendationsViewPR.prototype.ShowUI` | ShowUI | verified |
| New address One SQ helper | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L933) | `TriggerNBNAddress()` | helper / feature | verified |
| Existing address One SQ helper | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2224) | `existingAddressPSMACall(selectedBA)` | helper / feature | verified |
| Coverage confirmation click | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L1805) | `#vha-ign-coveragecheck` click handler | BindEvents | verified |
| Recommendation gating | [js/VHARecommendationsViewPR.js](js/VHARecommendationsViewPR.js#L2208) | `enableGetrecomBtn()` | validation helper | verified |
| Coverage render orchestration | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L64) | `VHACoverageCheckAppletPR.prototype.ShowUI` | ShowUI | verified |
| Coverage result expand/collapse | [js/VHACoverageCheckAppletPR.js](js/VHACoverageCheckAppletPR.js#L386) | `VHACoverageCheckAppletPR.prototype.BindEvents` | BindEvents | verified |

## Dependency context
- Recommendations view drives address selection and One SQ preparation.
- Coverage Check applet renders the results using globals set by the recommendations view.
- Shared state contract:
  - `window.coverageCheckRes`
  - `window.nbnResp`
  - `window.existAddrNbnResp`
  - `window.sManualAddrRes`
- Event path:
  - address dropdown / new address selection -> One SQ helper -> prepare coverage click -> coverage applet render.

## Verified vs needs-review
- Verified:
  - new and existing address One SQ request hooks exist in `VHARecommendationsViewPR.js`.
  - fixed-network One SQ details are displayed from `nbnResp`/`existAddrNbnResp`.
- needs-review:
  - `GNAFId` field normalization between `GnafPid` and `gnafPid`.
  - exact failure semantics for partial or multi-address One SQ responses.

## Traceability note
This mapping is based on the current repository implementation and should be used for BA handoff and developer review.
