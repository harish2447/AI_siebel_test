# Concerns

## Core Sections (Required)

### 1) Technical Debt and Known Issues

#### TODO/FIXME/HACK Comments in Production Code

| File | Line | Comment | Severity | Evidence |
|------|------|---------|----------|----------|
| js/VFTaskSessionFormAppletTBUIPR.js | 388 | `//TODO : map credit check status here` | Medium | [VFTaskSessionFormAppletTBUIPR.js](../../js/VFTaskSessionFormAppletTBUIPR.js#L388) |
| js/VHASmartAgentPopup.js | 584 | Reference to `'TODO_TYPE'` in LOV query | High | [VHASmartAgentPopup.js](../../js/VHASmartAgentPopup.js#L584) |
| js/VHASmartAgentPopup.js | 594 | Duplicate `'TODO_TYPE'` reference | High | [VHASmartAgentPopup.js](../../js/VHASmartAgentPopup.js#L594) |
| js/VHACreateActivityPopup.js | Line 1 (minified) | `'TODO_TYPE'` hardcoded in LOV SearchString | High | [VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js#L1) |

**Risk:** TODO_TYPE values appear hardcoded in LOV queries; unclear if this is placeholder or intentional.

#### File Naming Concerns

| File | Issue | Implication |
|------|-------|-------------|
| `core-siebel_del.js` (629.1 KB) | Filename suggests "delete" — marked for removal? | [TODO] Confirm if this is deprecated legacy code |
| `VFLaunchConnectFWAPR_revert.js` | Manual revert copy (implies rollback history) | [TODO] Automate version control instead of naming |
| `VHASalesCalculatorSSJViewPR_DCareFixed.js` (449.6 KB) | Suggests fixed version after DCare issues | [TODO] Document what the fix addresses |

### 2) Large Files and Complexity

| File | Size | Complexity Signals | Recommendation |
|------|------|-------------------|-----------------|
| css/theme-aurora.css | 1450.4 KB | Massive single file; likely contains unrelated overrides | **Split into feature-specific files** |
| js/DFASalesCalculatorSSJViewPR.js | 744.3 KB | Large Physical Renderer; probably mixed concerns | **Refactor into smaller components** |
| js/VHATSUpgradeViewPR.js | 596.1 KB | Large View renderer; complex logic | **Extract utilities and helpers** |
| js/VHASalesCalculatorSSJViewPR_DCareFixed.js | 449.6 KB | Duplicated logic from another file? | **Consolidate or clarify inheritance** |
| css/VHATheme.css | 354.5 KB | Large theme file | **Consider CSS-in-JS or modular approach** |

**[ASK USER]** Should these files be split for maintainability?

### 3) High-Churn Files (Git Volatility)

These files were modified most frequently in the last 90 days — indication of instability or active development:

| File | Changes | Implication |
|------|---------|------------|
| .github/agents/brd.agent.md | 4 | AI agent definition being refined |
| docs/BA_specs/sales-calculator-*.md | 4 each | Active feature development |
| .github/prompts/Pseudocode_template.md | 4 | Process still being standardized |
| .github/prompts/agent-guidelines.md | 3 | Tooling/workflow still evolving |

**Risk:** High churn in BA specs and agents suggests requirements are not stable — implement feature flag or experimental mode if needed.

### 4) Security Risks

#### Input Validation

**Risk: Insufficient input validation in custom code**

```javascript
// js/VHACreateActivityPopup.js
var data = e.data.ctx;
$(".VHACretActDescription").val(data.ActivityDescription);  // No sanitization
```

**Vectors:**
- XSS: `ActivityDescription` from user input not escaped before DOM insertion
- Stored XSS: If data stored in Siebel and retrieved later without escaping
- SQLi: If SQL queries constructed with user data (assumed handled by Business Services, but [TODO] confirm)

**Recommendation:**
- Use jQuery `.text()` instead of `.html()` for user data
- Escape all user input before DOM insertion
- Server-side validation in Business Services (verify this is done)

#### Missing Authentication/Authorization Checks

```javascript
// No explicit auth checks in PR/PM code
// Assumption: Siebel Business Services validate permissions server-side
```

**[ASK USER]** Are there any user-facing actions that should be restricted to specific roles?

#### Error Messages Exposing Internal Data

```javascript
alert("Overdue Account");  // Safe
// But [TODO] check for exceptions leaking stack traces
```

**Recommendation:** Test error scenarios to ensure no sensitive data is leaked.

#### Hardcoded Values

```javascript
$('[aria-label="Action Bar:Connect Prepaid"]').css("width","150px");
// Hardcoded applet names; brittle if Siebel config changes
```

**Better approach:** Move strings to configuration/constants.

### 5) Performance Bottlenecks

#### Large CSS Files

| File | Size | Impact |
|------|------|--------|
| theme-aurora.css | 1450.4 KB | Parsed on every page load; blocks rendering |
| VHATheme.css | 354.5 KB | Large override file |

**Recommendation:**
- Minify if not already done
- Lazy-load non-critical theme files
- Use CSS-in-JS or modular CSS (SCSS) for better splitting
- Consider critical CSS inlining

#### DOM Query Performance

```javascript
// Potential N+1 problem:
$('[id]').filter(function(){ return $('[id="'+this.id+'"]').length>1 });
// Scans DOM multiple times for duplicate IDs
```

**Recommendation:**
- Cache jQuery selections
- Use single query instead of nested loops
- Profile with DevTools to identify hotspots

#### Multiple jQuery UI Instantiations

```javascript
// Dialogs created dynamically without cleanup
$(".VHACretActContainer").dialog({ /* options */ });
```

**Risk:** Multiple dialog instances could accumulate in memory; [TODO] verify cleanup on close.

#### Business Service Call Latency

```javascript
// Sequential calls instead of parallel
GetActivityCategory(); // Call 1
GetActivityType(ActivityCategory); // Call 2 - waits for Call 1
```

**Recommendation:**
- Batch Service calls where possible
- Use Promise.all() or async/await for parallel calls
- Implement request caching for frequently called services

### 6) Maintainability Concerns

#### Minified Code Distribution

- Many JS files appear minified (e.g., `VHACreateActivityPopup.js` is 50+ KB on one line)
- Makes debugging difficult
- Source maps not present
- [TODO] Should minified/compressed files be checked into version control?

**Recommendation:**
- Store unminified source in Git
- Minify during deployment if needed
- Include source maps for production debugging

#### Lack of Comments and Documentation

- Code has minimal inline comments
- [TODO] Business logic in large PR files is not explained
- Newcomers cannot understand intent without BA specs

**Recommendation:**
- Add JSDoc comments to major functions
- Document complex selector/DOM manipulation
- Link comments to related BA specs

#### Inconsistent Code Style

- Minified and unminified files mixed
- Inconsistent spacing/formatting
- No linter enforcing standards
- [TODO] Run linter/formatter (ESLint + Prettier recommended)

### 7) Known Bugs or Limitations

#### [TODO] Placeholder Confirmation

**From code review:**
- `'TODO_TYPE'` appears in multiple LOV queries — is this a placeholder or bug?
  - [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) — `getActivityCategory()` and `getActivityType()` functions
  - [js/VHASmartAgentPopup.js](../../js/VHASmartAgentPopup.js) — similar pattern

**Impact:** Activity category/type dropdown may not work as intended; must be verified.

#### Dialog Lifecycle

**Potential memory leak:**
```javascript
// Dialogs appended to body without ID or cleanup strategy
$("body").append(VHACreateActivityPopup.GetCretActContainer(data));
$(".VHACretActContainer").dialog({ /* ... */ });
// Multiple dialogs could accumulate
```

**[TODO] Verify:** Does jQuery UI cleanup on dialog close, or do elements accumulate?

#### Duplicate ID Handling

```javascript
var $itemsThatHasIdDuplicate = $("[id]").filter(function(){
  return $('[id="'+this.id+'"]').length>1
});
$itemsThatHasIdDuplicate.attr("id", function(i,val){
  return "newID"+(i+1)  // Generates: newID1, newID2, ...
});
```

**Problem:**
- Works around Siebel duplicate IDs by renaming
- Subsequent selectors must use new ID names (brittle)
- Could break if Siebel structure changes

**Better approach:** Use CSS classes or data attributes instead.

### 8) Scalability Issues

#### Per-Instance State in Browser

**Current Architecture:**
- Each user's browser loads all JS/CSS independently
- No server-side caching of derived data
- Workflows/Services called fresh for each user action

**Potential bottleneck:**
- High concurrent users → High Siebel Service call volume
- No request deduplication or client-side caching
- [TODO] Implement Service response caching

#### Large Theme Files

**Problem:** All CSS loaded for all users, even if not applicable to their role/vertical

**Solution:**
- Lazy-load role/vertical-specific themes
- Serve only relevant CSS to each user

### 9) Evidence

- [.codebase-scan.txt](../../docs/codebase/.codebase-scan.txt) — FILE METRICS, HIGH-CHURN files, TODOs
- [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) — Large file, TODO_TYPE issue, security concerns
- [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) — Duplicate ID workaround, hardcoded selectors
- [css/theme-aurora.css](../../css/theme-aurora.css) — Large CSS file
- [README.md](../../README.md) — Deployment architecture
- [docs/BA_specs/customer-dashboard-scenarios.md](../../docs/BA_specs/customer-dashboard-scenarios.md) — Feature development activity

## Extended Sections (Optional)

### Deprecated Patterns

| Pattern | Implication | Migration Path |
|---------|-------------|-----------------|
| Siebel OpenUI PhysicalRenderer | Framework-specific; hard to test | [TODO] Consider Web Components for portability |
| Minified inline HTML | Unreadable and unmaintainable | Extract to templates |
| Global `SiebelApp` access | Tightly coupled to Siebel | Introduce adapter layer |
| Manual ID generation | Error-prone | Use CSS selectors or data attributes |

### Code Quality Metrics

**Currently Not Available:**
- Cyclomatic complexity (high files likely > 10)
- Test coverage (0% — no tests)
- Code duplication (large files suggest copy-paste)
- Maintainability index (likely low for 500+ KB files)

**Recommendation:** Implement SonarQube or similar to track over time.

### Compliance and Regulatory Concerns

**[TODO] Questions for business:**
- Is this system subject to PCI DSS? (Credit card handling suggested by file names)
- GDPR / CCPA data privacy requirements?
- Audit logging requirements?
- SOX (if financial transactions)?

**Current State:**
- No audit trail in custom code
- No data deletion/retention policy documented
- [TODO] Verify Siebel backend compliance

### Incident Response

**No incident response process documented** for this repository.

**[ASK USER]**
- How are production issues escalated?
- Rollback procedure if deployment fails?
- How to revert to previous file version?

**Current mitigation:**
- Manual revert files exist (e.g., `*_revert.js`)
- Git history available for rollback
- [TODO] Automate rollback via Git revert

### Technology Obsolescence Risk

| Technology | Status | Risk |
|------------|--------|------|
| jQuery | Still maintained but legacy (jQuery 1.x or 2.x in use?) | Medium — no ES6+ support |
| jQuery UI | Maintenance mode; has UX issues | Medium — consider alternatives (Bootstrap, Material UI) |
| Siebel OpenUI | Vendor-dependent; retirement unknown | High — if Siebel modernizes, framework changes needed |
| Bootstrap 3 (inferred) | End-of-life | High — vulnerability exposure, missing modern features |

**Recommendation:**
- Document Siebel and jQuery versions being used
- Plan migration to modern UI framework (React, Vue, Web Components)
- Update Bootstrap to current version (5.x)

