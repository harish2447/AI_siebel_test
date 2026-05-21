---
feature: FEATURE_TITLE
version: 1.0
generated_by: siebel-meta-agent
generated_at: ISO_8601_TIMESTAMP
status: draft
---

# Pseudocode: FEATURE_TITLE

## Purpose
Explain business intent and technical objective in 2-4 sentences.

## Scope
- In scope: ...
- Out of scope: ...

## Module Summary
- Module: MODULE_NAME
- Responsibilities: responsibility_1, responsibility_2
- Files: [FolderName/PATH_TO_FILE.js](FolderName/PATH_TO_FILE.js)

## Spec Sections Index

Documents produced for this feature and where each section lives:

| Section | Description |
|---|---|
| Overview | Business intent, objective, and affected modules |
| Current State | How the code currently behaves (before changes) |
| Desired Behavior | What the code should do after implementation |
| Siebel Mapping | Applet, PM, PR, service, and config references |
| Open UI Design | PR/PM class structure, method responsibilities |
| Manifest Plan | Files to create, update, or register in the manifest |
| Functional Rules | Business rules that must hold true at runtime |
| Non-Functional Rules | Performance, security, and compatibility constraints |
| Acceptance Criteria | Measurable conditions confirming the feature is done |
| Test Plan | Scenario IDs, test data, and environment requirements |
| Risks and Dependencies | Known blockers, assumptions, and downstream impacts |
| Implementation Notes | Dev guidance, backward-compatibility notes, BA interpretation |

## Function: <functionName>
- Lifecycle Role: ShowUI | BindData | BindEvents | EndLife | helper | validation | feature | shared
- Required sections per function: include both `Behavior Extraction` and `Low-Level PseudoCode Template`.

### Behavior Extraction
- User actions supported: ...
- UI states changed: ...
- Workflows used: ...
- Business Services used: ...
- Data dependencies: ...
- Selectors used: ...
- Repeated logic: ...
- Mode-based conditions: ...
- Validation rules: ...

### Low-Level PseudoCode Template

MODULE: [Component Name]
PURPOSE: [What it does]

INPUTS:
  - input1: Type (description)
  - input2: Type (description)

OUTPUTS:
  - output1: Type (description)
  - output2: Type (description)

MAIN LOGIC:
FUNCTION MainFunction(inputs)

    // STEP 1: Initialize
    INITIALIZE variables
    SET defaults

    // STEP 2: Validate Inputs
    VALIDATE input1
        IF invalid
            LOG error
            RETURN error response

    VALIDATE input2
        IF invalid
            LOG error
            RETURN error response

    // STEP 3: Business Logic
    TRY
        QUERY database for existing records

        IF record exists
            IF update mode
                UPDATE record with new data
            ELSE
                RETURN error "Duplicate"
        ELSE
            CREATE new record

    // STEP 4: External Integration
    IF integration required
        CALL external system API
        WAIT for response

        IF response successful
            UPDATE local status
        ELSE
            ROLLBACK changes
            RETURN error

    // STEP 5: Finalize
    COMMIT transaction
    LOG success

CATCH error
    ROLLBACK transaction
    LOG error details
    RETURN error response

RETURN success response

END FUNCTION

ERROR HANDLING:
  - Input validation errors → Return to user with message
  - Database errors → Log and rollback
  - External system errors → Log and retry
  - Unexpected errors → Log full stack trace

Sample pseudocodes snippets:
BindEvents
 
FUNCTION BindEvents
  ATTACH handlers to rendered elements
  MAP physical actions to logical actions
  HANDLE hover / click / input / refresh events
END FUNCTION
 
ShowUI pseudo-code

FUNCTION ShowUI
  CREATE container
  BUILD markup
  APPLY initial styles
  INITIALIZE widgets if needed
  APPLY mode-specific layout rules
END FUNCTION
 
BindData pseudo-code
 
FUNCTION BindData
  READ metadata
  READ data values
  MAP values to UI elements
  APPLY formatting
  APPLY visibility and state rules
  REFRESH UI
END FUNCTION

Code mapping:
- [FolderName/PATH_TO_FILE.js](FolderName/PATH_TO_FILE.js) - `FUNCTION_NAME()`

## Data Flows and Dependencies
- Reads from: PM properties, applet controls, service responses
- Writes to: PM properties, UI state, payload objects
- Calls: moduleA.method(), utils.formatDate()
- Events raised: EVENT_NAME

## Failure and Edge Cases
- Invalid or missing inputs
- Empty result sets
- Service errors or malformed payload
- State conflicts across PM/PR lifecycle

## Notes for Implementer
- Test data suggestions
- Backward-compatibility concerns
- BA interpretation notes

## Code Splitting Guidance

Assign each function to its target file based on its lifecycle role:

| Function | Lifecycle Role | Target File |
|---|---|---|
| FUNCTION_NAME | ShowUI / BindData / BindEvents / EndLife / helper | dom.js / binddata.js / events.js / validation.js / shared/utils.js |

### Dependency extraction order
1. Constants (no dependencies)
2. Pure helper functions (depend only on constants)
3. Event handlers (depend on helpers and DOM)
4. Feature logic (depend on helpers, validation, and events)
5. Main PR shell (orchestration only — no inline logic)

Rules: avoid circular dependencies, preserve superclass calls, maintain lifecycle order (ShowUI → BindData → BindEvents → EndLife).

## Coverage Checklist
- Each function block maps to at least one real file/symbol
- Side effects and events are identified
- Error paths are documented
- Assumptions are explicit

## Change History
- v1.0 - generated by siebel-meta-agent at ISO_8601_TIMESTAMP

## Code Mapping
- Use the `context-map` skill to identify dependencies and related tests.
- Map pseudocode blocks to specific scenarios and files.
- Example:
  - Scenario: SCENARIO_TITLE
    - Pseudocode Block: FUNCTION_NAME
    - File: [FolderName/PATH_TO_FILE.js](FolderName/PATH_TO_FILE.js)

## Structured Walkthroughs
- Use the `code-tour` skill to generate walkthroughs for complex logic.
- Ensure walkthroughs are persona-targeted and include step-by-step mappings.
