# Integrations

## Core Sections (Required)

### 1) External APIs and Services

**All calls go through Siebel backend — no direct external APIs from browser.**

| Service | Type | Called From | Purpose | Evidence |
|---------|------|-------------|---------|----------|
| Siebel Business Services | RPC | Custom PR/PM code | Data retrieval, business logic execution | [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) - `CallBS("VF Generate Activity Service", "GenerateActivity", ...)` |
| Siebel Workflows | RPC | Custom PR/PM code | Asynchronous data pipeline, rule execution | [docs/BA_specs/customer-dashboard-mappings.md](../../docs/BA_specs/customer-dashboard-mappings.md) - workflow references |
| Siebel LOV (List of Values) | Query | Custom PR/PM code | Dropdown/autocomplete population | [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) - `GetPickListValues()` |
| Siebel Configuration List | Query | Custom PR/PM code | Dynamic template/config retrieval | [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) - `GetConfigList()` |

### 2) Authentication and Authorization

**Authentication:** Inherited from Siebel session
- Custom code does **not** handle login/auth
- All requests use existing Siebel session token
- Session expires per Siebel server configuration

**Authorization:**
```javascript
// Role-based access
var roleName = SiebelApp.S_App.GetProfileAttr("VHA Role Name");

// [TODO] How are permissions enforced for specific actions?
// Assumption: Siebel Business Services validate permissions server-side
```

**Credential Storage:**
- No secrets in custom code (hardcoded URLs, API keys, or tokens not found)
- [ASK USER] Are there any integration credentials needed? (If yes, where are they stored?)

### 3) Databases

**Direct database access:** None from browser
- All data queries go through Siebel Business Services or Workflows
- Siebel handles database connections (SQL Server, Oracle, DB2, or other configured backend)

**Data Model:**
- [TODO] Siebel business component schema not documented here
- Examples of queried entities:
  - VHA Contacts (profile data)
  - VHA Accounts (billing/service)
  - VHA Coverage (service availability)
  - VHA Activities (audit trail)
  - Orders, Transactions, Products (vertical-specific)

### 4) API Gateway / Proxy

**GitHub API:**
- Used by GitHub Actions workflow
- Detects file changes via GitHub Compare API
- [README.md](../../README.md) - "GitHub Compare API for change detection"

**Siebel Application Server:**
- Proxy between browser and backend
- HTTP/HTTPS transport (configured in deployment)
- [ASK USER] What is the exact protocol/port configuration?

### 5) Monitoring and Observability

**No APM or structured logging detected** ([evidence: scan output](../../docs/codebase/.codebase-scan.txt) - no monitoring config)

**What might exist (not verified):**
- Siebel Server-side application logs (outside this repo)
- Browser console logs (development mode only)
- [TODO] Is there CloudWatch, DataDog, New Relic, or similar integration?

**Debugging Support:**
- [js/sanitycheck.js](../../js/sanitycheck.js) — Likely sanity check / diagnostic utility
- [css/sanitycheck.css](../../css/sanitycheck.css) — Diagnostic UI styles
- [TODO] Document what sanity check performs

### 6) Message Queues and Event Buses

**None detected.** All communication is synchronous RPC (Siebel Business Service calls) or query-based.

- [TODO] Are there any asynchronous workflows that should be documented?
- [TODO] Does Siebel use any event-driven patterns (e.g., pub/sub for real-time updates)?

### 7) Data Model and Schemas

**Inferred from code (not authoritative):**

```
VHA Contact
├── Primary Id
├── Name
├── Role (from profile attributes)
└── MSISDN (if mobile-related)

VHA Account
├── Object Id
├── Account Number
├── Billing Account
├── Status (e.g., "Overdue")
└── Associated Assets/Services

VHA Activity
├── Category (LOV from Siebel)
├── Type (LOV from Siebel)
├── Description
├── Comments
└── Template (from VHA Configuration List)

VHA Coverage
├── Coverage Type (geographic/service-based)
└── Status (available/unavailable)
```

**[ASK USER]** Can you provide the actual Siebel business component schema or entity relationship diagram?

### 8) Configuration and Secrets

**Repository Variables (GitHub Actions):**
```
JS_DEST_PATH       → Destination path on Siebel server for JS files
CSS_DEST_PATH      → Destination path on Siebel server for CSS files
```

**Required Environment:**
- Self-hosted GitHub Actions runner
- SSH key or credential for Siebel server access
- Write permissions to deployment paths

**No `.env.example` or `.env` file found** — deployment vars are managed in GitHub Actions settings.

### 9) Evidence

- [README.md](../../README.md) — Deployment workflow and GitHub Actions
- [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) — Service and LOV calls
- [docs/BA_specs/customer-dashboard-mappings.md](../../docs/BA_specs/customer-dashboard-mappings.md) — Business component mappings
- [js/sanitycheck.js](../../js/sanitycheck.js) — Diagnostic utility
- [.codebase-scan.txt](../../docs/codebase/.codebase-scan.txt) — No external integrations detected

## Extended Sections (Optional)

### Siebel Business Service Patterns

**Service Invocation Pattern:**

```javascript
var Inputs = SiebelApp.S_App.NewPropertySet();
Inputs.SetProperty("Account Object Id", data.AccountId);
Inputs.SetProperty("Asset Object Id", data.AssetId);
Inputs.SetProperty("Category", data.Category);
VHAAppUtilities.CallBS("VF Generate Activity Service", "GenerateActivity", Inputs, {
  onSuccess: function(output) { 
    // Handle result
  }
});
```

**Known Services (inferred from code):**
- `VF Generate Activity Service` → `GenerateActivity` method
- Activity Category / Type LOV queries
- VHA Configuration List queries
- [TODO] Document all available Business Services

### Siebel Workflow Integration

**Workflows mentioned in BA specs:**
- [docs/BA_specs/customer-dashboard-mappings.md](../../docs/BA_specs/customer-dashboard-mappings.md) — Dashboard initialization workflow
- [TODO] List all workflow names and purposes

### Data Synchronization

**Refresh Strategy:** [TODO] Not documented
- Do dashboards auto-refresh? (mentioned in open question in customer-dashboard spec)
- What is the refresh interval?
- Is real-time push supported via WebSocket or polling?

### Backup and Recovery

**No backup/recovery logic in custom code** — handled by Siebel infrastructure.

### Disaster Recovery

**File Redeployment:**
- Files are stored in GitHub; full history available
- Rollback via reverting Git commits and redeploying
- [Evidence: revert files](../../js/VFLaunchConnectFWAPR_revert.js)

### Testing Integration Points

**No test environment configuration detected** ([evidence: scan output](../../docs/codebase/.codebase-scan.txt) - no test framework or config)

- [TODO] How are Business Services tested? (Mock vs. real backend?)
- [TODO] Is there a staging Siebel server for integration testing?

### Third-Party Service Dependencies

**Direct:**
- None detected

**Indirect (via Siebel backend):**
- [TODO] Are there payment processors, SMS gateways, or other backend integrations?
- Examples from file names suggest:
  - Credit card processing (VFCreditCard*.js files)
  - Billing systems (VFBillingAccount*.js files)
  - Fulfillment systems (SSJFulfillment*.js files)

