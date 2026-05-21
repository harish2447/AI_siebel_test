# BA Guidelines: Requesting Changes and Reviewing Agent Outputs

## Purpose
Help Business Analysts convert product intent into precise, traceable, and implementation-ready change requests.

## 1. Request format (send this in one message)
- Feature title
- Business objective
- Expected behavior (happy path)
- At least one failure or edge behavior
- Priority: High | Medium | Low
- Scope constraints (applet/module/page)

Recommended additions:
- Sample data
- Screenshots or current UI path
- Compliance or audit constraints

## 2. What the agent returns
- Scenario file: `docs/BA_specs/<feature>-scenarios.md`
- Pseudocode file: `docs/BA_specs/<feature>-pseudocode.md`
- Mapping file: `docs/BA_specs/<feature>-mappings.md`

Each artifact includes metadata and explicit code mappings.

## 3. How to review scenarios
- Verify each Scenario is testable and unambiguous.
- Confirm every Given/When/Then step has a mapping entry.
- Check that negative paths are covered.
- Mark uncertain mappings as `needs-review` with a short comment.

## 4. How to review pseudocode
- Confirm business rules appear in deterministic order.
- Check preconditions and postconditions match BA intent.
- Validate error paths and side effects are documented.
- Ensure each function block references real files/symbols.
- Verify behavior extraction is complete for each function: user actions, UI states changed, workflows used, business services used, data dependencies, selectors used, repeated logic, mode-based conditions, and validation rules are all documented.
- Verify low-level pseudocode is complete for each function: module purpose, inputs, outputs, step-by-step main logic, and error handling are all documented.
- Reject pseudocode artifacts where a function has behavior extraction but is missing the low-level pseudocode block.
- Reject pseudocode artifacts where a function is missing `Workflows used` or `Business Services used` in behavior extraction.

## 5. Implementation handoff expectations
- Implementation agents include an `AGENT_CHANGE` marker for automated edits.
- PRs include `AGENT_ID` and reference implemented scenario IDs.
- Changes outside approved scope must be flagged before implementation.

## 6. Fast approval checklist
- Business value is clear.
- Acceptance criteria are measurable.
- Mappings are sufficient for developer handoff.
- Open questions and assumptions are explicitly listed.

## 7. Example BA flow
1. BA submits request for Return Approval behavior update.
2. Agent generates scenarios, pseudocode, and mapping artifacts.
3. BA approves scenarios 1 and 2, marks scenario 3 as out of scope.
4. Developer or execution agent implements only approved scenarios with `AGENT_ID` traceability.

## 8. Glossary
- Agent: automated assistant that analyzes and optionally edits code.
- BA: Business Analyst.
- Mapping: link from a requirement step to file and function.

## 9. Code Mapping and Pseudocode Integration

### Code Mapping
- Ensure every Given/When/Then step in scenarios has a corresponding code mapping.
- Use the `context-map` skill to identify dependencies, related tests, and reference patterns.
- Validate that mappings are traceable to specific files and functions.

### Pseudocode Integration
- Use the `code-tour` skill to generate structured walkthroughs for complex logic.
- Ensure pseudocode references real files and symbols.
- Include deterministic business rules, error handling, and side effects.
- Map pseudocode blocks to scenarios and code mappings for traceability.

## 10. How to review lifecycle classification

Each function in a pseudocode artifact should be annotated with exactly one lifecycle role. Verify:
- `ShowUI` — used only for rendering and DOM setup; contains no business logic.
- `BindData` — used only for mapping PM data to UI controls; contains no event wiring.
- `BindEvents` — used only for attaching event listeners; does not modify data directly.
- `EndLife` — used only for cleanup; removes listeners and nulls references.
- Helper / validation / feature / shared — used for everything else; must not duplicate lifecycle responsibilities.

If a function spans multiple roles, flag it as a candidate for splitting.

## 11. Spec section expectations

The agent produces pseudocode documents structured around the following 12 sections. Confirm each is present and complete before approval:

1. **Overview** — Business intent, objective, and affected modules.
2. **Current State** — How the code currently behaves (before changes).
3. **Desired Behavior** — What the code should do after implementation.
4. **Siebel Mapping** — Applet, PM, PR, service, and config references.
5. **Open UI Design** — PR/PM class structure, method responsibilities.
6. **Manifest Plan** — Files to create, update, or register in the manifest.
7. **Functional Rules** — Business rules that must hold true at runtime.
8. **Non-Functional Rules** — Performance, security, and compatibility constraints.
9. **Acceptance Criteria** — Measurable conditions confirming the feature is done.
10. **Test Plan** — Scenario IDs, test data, and environment requirements.
11. **Risks and Dependencies** — Known blockers, assumptions, and downstream impacts.
12. **Implementation Notes** — Dev guidance, backward-compatibility notes, BA interpretation.

## 12. Code structure review

When the agent provides code splitting advice, validate the following:
- Each function is assigned to exactly one target file based on its lifecycle role.
- The main PR shell contains only orchestration code — no inline business logic.
- Constants are extracted before any other module depends on them.
- Pure helpers are extracted before event handlers or feature logic reference them.
- No circular dependencies exist between modules.
- Superclass calls (`this._super()` or equivalent) are preserved in lifecycle methods.
- Lifecycle method execution order is maintained: ShowUI → BindData → BindEvents → EndLife.

Target file expectations:

| File | Purpose |
|---|---|
| Main PR shell | Orchestration and lifecycle wiring only |
| constants.js | All literal values and configuration keys |
| events.js | Event handler definitions |
| dom.js | DOM queries, selectors, and ShowUI helpers |
| validation.js | All input and state validation rules |
| shared/utils.js | Pure functions reused across multiple files |
| feature/\*.js | Self-contained feature blocks (one file per feature) |

End of guidelines.
