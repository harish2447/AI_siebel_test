# Testing

## Core Sections (Required)

### 1) Test Framework and Setup

**No test framework detected** ([evidence: scan output](../../docs/codebase/.codebase-scan.txt) - "PERFORMANCE & TESTING: No performance testing configs detected")

**Current State:**
- No `package.json` with test scripts
- No Jest, Mocha, Jasmine, QUnit, or similar configuration
- No `pytest.ini`, `tox.ini`, or Python test config
- No `Makefile` with test targets

**[ASK USER]** Is testing done manually or via a separate test repository?

### 2) Test File Organization

**No unit or integration tests in this repository.**

**Business Acceptance Tests** (in `docs/BA_specs/`):

```
docs/BA_specs/
├── customer-dashboard-scenarios.md      # Gherkin scenarios (BDD-style)
├── customer-dashboard-pseudocode.md     # Implementation pseudocode
├── customer-dashboard-mappings.md       # Siebel object mappings
├── sales-calculator-scenarios.md
├── sales-calculator-pseudocode.md
├── sales-calculator-mappings.md
├── recycle-bin-record-restoration-*
└── one-sq-coverage-check-*
```

**Pattern:** Business requirements are documented as Gherkin-style scenarios, but not executed as automated tests.

### 3) Assertion/Testing Patterns

**Example Scenario (from docs/BA_specs/customer-dashboard-scenarios.md):**

```gherkin
### Scenario 1: Dashboard initialization renders contact overview and account context
Given the user opens Customer Dashboard view
When view Init and ShowUI run
Then contact, account, action controls, and dashboard card placeholders are initialized using workflow and profile data
```

**[TODO] Clarify:**
- Are these scenarios executed manually or via automation?
- Is there a separate test framework that imports these specs?

### 4) Mocking Strategy

**No mocking framework detected.**

**Implied Mocking Needs:**
- Siebel Business Services (mock API calls)
- Siebel Workflows (mock async data retrieval)
- jQuery dialogs and animations
- DOM queries and jQuery selectors

**[ASK USER]** How are Siebel Business Services tested? Is there:
- A mock Siebel server for testing?
- A test mode that intercepts service calls?
- Dependency injection to swap real services with mocks?

### 5) Test Execution

**No automated test runner detected.**

**Manual Testing Workflow (inferred from README):**

```
1. Create feature branch
2. Add/modify .js or .css files
3. Deploy to staging Siebel environment via self-hosted runner
4. Manual QA testing in browser
5. If tests pass → PR approved
6. Merge to main → production deployment
```

**[ASK USER]** What is the QA process? 
- Manual smoke testing only?
- Functional testing checklist?
- Regression testing coverage?

### 6) Coverage Measurement

**No coverage measurement** — no `.nycrc`, `coverage/` config, or coverage thresholds detected.

**[TODO]** Implement coverage tracking once test framework is chosen.

### 7) Testing Concerns and Gaps

| Gap | Severity | Impact |
|-----|----------|--------|
| No unit tests | High | Regressions not caught early |
| No integration tests | High | Business Service integration not verified |
| No e2e tests | Medium | User workflows not tested end-to-end |
| No mocking framework | High | Tests would require real Siebel server |
| No CI/CD test gates | High | Code can merge without test results |
| No accessibility tests | Medium | ARIA and a11y bugs not caught |
| No performance tests | Medium | Large files (1450 KB CSS) not benchmarked |

### 8) Evidence

- [docs/BA_specs/customer-dashboard-scenarios.md](../../docs/BA_specs/customer-dashboard-scenarios.md) — Gherkin-style test scenarios
- [docs/BA_specs/customer-dashboard-mappings.md](../../docs/BA_specs/customer-dashboard-mappings.md) — Mappings of Siebel objects to PR/PM code
- [.codebase-scan.txt](../../docs/codebase/.codebase-scan.txt) — Confirmed no test framework
- [README.md](../../README.md) — Manual deployment workflow

## Extended Sections (Optional)

### Recommended Test Architecture

**Proposed Approach:**

```
1. Unit Tests (Jest)
   - Mock Siebel globals (SiebelApp, SiebelAppFacade)
   - Test PR/PM class methods in isolation
   - Test utility functions

2. Integration Tests (Jest + Siebel mock server)
   - Mock Business Service responses
   - Test full PR initialization → Service call → UI update flow
   - Validate DOM manipulation

3. E2E Tests (Cypress or Selenium)
   - Real Siebel test environment
   - User workflows: create activity, view dashboard, etc.
   - Cross-browser compatibility

4. Visual Regression Tests
   - Screenshot diffs for CSS changes
   - Particularly important for large theme files

5. Accessibility Tests (Axe, WAVE)
   - ARIA label validation
   - Keyboard navigation
   - Screen reader compatibility
```

### How Business Specs Are Tested

**Current Process (inferred):**

1. BA writes Gherkin scenarios in `docs/BA_specs/*-scenarios.md`
2. BA identifies Siebel mappings in `*-mappings.md`
3. Dev implements PR/PM code based on mappings
4. QA manually tests against scenarios
5. No automated scenario execution detected

**[TODO] Recommendation:** Use Cucumber or similar to:
- Parse `.feature` files
- Execute scenarios against test Siebel environment
- Report results in CI/CD

### Environment Matrix

**Testing Environments (inferred):**

| Env | Purpose | Access |
|-----|---------|--------|
| Development | Local code editing | Developer machine |
| Staging | Integration testing | Test Siebel server (deployed via self-hosted runner) |
| Production | Live system | Siebel production server |

**[ASK USER]** 
- Is there a shared staging environment or per-developer sandboxes?
- How long are staging deployments retained?
- Can production deployments be tested before merge?

### Performance Testing

**No performance benchmarks detected.**

**[TODO] Add performance tests for:**
- Large file loading (theme-aurora.css: 1450 KB)
- DOM query performance (hundreds of jQuery selectors)
- Dialog/popup rendering speed
- Business Service call latency

**Example benchmark:**
```javascript
// Jest performance test
test('ShowUI executes within 500ms', () => {
  const start = performance.now();
  buttonWidthPR.ShowUI();
  const duration = performance.now() - start;
  expect(duration).toBeLessThan(500);
});
```

### Debugging and Diagnostics

**Utilities Present:**

| File | Purpose | Usage |
|------|---------|-------|
| [js/sanitycheck.js](../../js/sanitycheck.js) | Diagnostic checks | [TODO] Clarify what checks it performs |
| [css/sanitycheck.css](../../css/sanitycheck.css) | Diagnostic UI styles | [TODO] Used by sanitycheck.js? |

**Browser Console Debugging (assumed available):**
- `console.log()` for ad-hoc debugging
- Browser DevTools for DOM inspection
- Network tab for Service call inspection

**[TODO]** Document or implement:
- Structured logging utility
- Performance profiling entry points
- Error tracking/reporting

### Test Metrics and Reporting

**No test metrics reported** in:
- CI/CD logs
- Pull request comments
- Quality gate dashboards

**[TODO] Implement:**
- Test execution time tracking
- Flaky test detection
- Coverage reports
- Trend visualization

