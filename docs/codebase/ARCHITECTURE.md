# Architecture

## Core Sections (Required)

### 1) Overall Architecture Pattern

**Architecture Type:** Server-Driven UI Customization Layer

This repository contains client-side customizations that extend a commercial Siebel CRM application server. The architecture is fundamentally browser-based, with no backend logic — all customizations are declarative JavaScript and CSS deployed as static assets.

**Deployment Model:**
```
GitHub Repository (this repo)
    ↓ [merge to main]
GitHub Actions Workflow
    ↓ [detect file changes]
Self-Hosted Runner
    ↓ [SCP/Copy]
Siebel Application Server
    ↓ [HTTP/HTTPS]
Browser (Siebel OpenUI Client)
    ↓ [load .js and .css]
DOM Manipulation & Event Binding
```

### 2) Layered/Modular Organization

**Organization Style:** Feature-based + Framework-based hybrid

The codebase is organized primarily by **business vertical** (VHA, VF, VFSPS, etc.) rather than by technical layer:

```
VHA (Vertical Housing Authority)
├── Dashboard Feature
│   ├── VHACustomerDashboardViewPR.js (UI rendering)
│   ├── VHACustomerDashBrd.css (styling)
│   └── docs/BA_specs/customer-dashboard-* (requirements)
│
├── Sales Calculator
│   ├── VHASalesCalculatorViewPR.js
│   ├── VHASalesCalcSSJ.css
│   └── docs/BA_specs/sales-calculator-*
│
└── [Other features...]

VF (Verizon/Fleet)
├── Billing Applets (VFBillingAccountFormAppletPR.js)
├── Account Search (VFAccountContactListAppletTBUIPR.js)
└── [Other features...]

VFSPS (Verizon Sales Provisioning System)
├── Order Entry (VFSPSOrderSummaryOLIPR.js)
├── Customer Management (VFSPSCustomerDetailsPR.js)
└── [Other features...]
```

### 3) Data Flow

**Request Flow (Page Load):**

```
1. Browser → Siebel Server (HTTP/HTTPS)
2. Siebel Server loads View + Applets + associated CSS/JS
3. Siebel Framework:
   a. Parses JSOM XML for views and applets
   b. Creates DOM structure
   c. Executes *PostLoad.js scripts
4. PostLoad Execution:
   a. Registers custom Physical Renderers (SiebelAppFacade.XxxPR)
   b. Initializes custom event bindings
   c. Calls ShowUI() on all loaded renderers
5. ShowUI() Execution (e.g., ButtonWidth_PR.ShowUI):
   a. Manipulates DOM (jQuery selectors)
   b. Binds event handlers
   c. Calls Siebel Business Services via SiebelApp.S_App
   d. Updates UI based on data
6. User Interaction:
   a. DOM events trigger handler code
   b. Handlers call Siebel Services (e.g., "Generate Activity Service")
   c. Services return data asynchronously
   d. Callbacks update UI
```

**Example: VHACustomerDashboardViewPR.js**
- Listens for view Init event
- Fetches customer profile data via Siebel workflow/service
- Renders coverage cards, NBA offers, recent interactions
- Binds drilldown handlers to cards

**Key Insight:** All data originates from Siebel backend; custom code only renders/styles/wires events — no persistent state in JS.

### 4) Design Patterns

#### Pattern 1: Siebel Physical Renderer (PR)

```javascript
// Standard pattern in all *PR.js files
if(typeof(SiebelAppFacade.ButtonWidth_PR)==="undefined"){
  SiebelJS.Namespace("SiebelAppFacade.ButtonWidth_PR");
  define("siebel/custom/ButtonWidth_PR",["order!siebel/phyrenderer"],function(){
    function ButtonWidth_PR(pm){ /* constructor */ }
    SiebelJS.Extend(ButtonWidth_PR, SiebelAppFacade.PhysicalRenderer);
    ButtonWidth_PR.prototype.ShowUI = function(){ /* UI logic */ };
    return ButtonWidth_PR;
  });
}
```

- **Responsibility:** Override Siebel UI rendering for a specific applet/view
- **Lifecycle:** Instantiated after applet/view DOM is ready
- **Scope:** Single applet or view

#### Pattern 2: Post-Load Script Registration

```javascript
// Executed after Siebel controls load
(function() {
  // Register custom PR
  SiebelAppFacade.MyCustomPR = function() { /* ... */ };
  SiebelJS.Extend(MyCustomPR, SiebelAppFacade.PhysicalRenderer);
})();
```

#### Pattern 3: Service Invocation

```javascript
// Call Siebel Business Service
var Inputs = SiebelApp.S_App.NewPropertySet();
Inputs.SetProperty("ParamName", value);
VHAAppUtilities.CallBS("ServiceName", "MethodName", Inputs, callback);
```

#### Pattern 4: DOM Query + jQuery Event Binding

```javascript
// Siebel-specific selectors
$('[aria-label="Action Bar:Home"]').css("width", "150px");
$(".VHACretActDescription").on("keyup", handler);
```

#### Pattern 5: CSS Class Hierarchy

```css
/* Vertical-specific overrides */
.VHATheme { /* base styles */ }
.VHACreateActivityPopup { /* feature scoped */ }
.VHACretActContainer { /* component scoped */ }
```

### 5) Integration Points

**Internal Integrations:**
- Siebel Business Services (via `VHAAppUtilities.CallBS`)
- Siebel Workflows (for asynchronous data retrieval)
- Siebel Profile Attributes (via `SiebelApp.S_App.GetProfileAttr`)
- Siebel Business Components (via `GetBusComp()`)

**External Integrations:**
- None directly from browser (all go through Siebel backend)

**Data Dependencies:**
- Siebel CRM database (accessed via Business Services)
- Configuration lists (Siebel LOV tables)
- User profile data (permissions, role)

### 6) Asynchrony and State Management

**Synchronous:** DOM manipulation, event binding (instant)
**Asynchronous:** Business Service calls (callbacks)
**Callback Pattern:**

```javascript
VHAAppUtilities.CallBS("Service", "Method", inputs, {
  onSuccess: function(output) { /* Handle result */ },
  onError: function(error) { /* Handle error */ }
});
```

**State Management:**
- [TODO] Unclear if local variables persist across user actions or if state is re-fetched from Siebel on each interaction
- [TODO] Clarify whether dialog/popup instances create memory leaks or if jQuery UI cleans up properly

### 7) Error Handling

**Observed Patterns:**
- Silent failures (no visible error messages in most PR files)
- Alert dialogs for user-facing errors: `alert("Overdue Account")` ([js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js))
- [TODO] No consistent error logging framework detected; errors likely silent

**Risks:**
- No global error handler observed
- Exceptions in custom code could break Siebel UI

### 8) Evidence

- [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) — Physical Renderer pattern
- [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) — Dialog, service invocation, DOM manipulation
- [js/VHASmartAgentPopup.js](../../js/VHASmartAgentPopup.js) — Autocomplete, template rendering
- [css/VFCustom.css](../../css/VFCustom.css) — CSS class hierarchy
- [docs/BA_specs/customer-dashboard-mappings.md](../../docs/BA_specs/customer-dashboard-mappings.md) — Applet/PR/PM mappings
- [README.md](../../README.md) — Deployment workflow

## Extended Sections (Optional)

### Security Model

- **Authentication:** Handled entirely by Siebel server; custom code inherits session security
- **Authorization:** Implemented via Siebel role/permission checks (e.g., `GetProfileAttr("VHA Role Name")`)
- **Input Validation:** [TODO] Not consistently visible in custom code; likely delegated to Siebel Business Services
- **XSS Risk:** jQuery `.html()` calls could be vulnerable if data is not escaped; audit needed for data insertion points

### Performance Considerations

- **Large Files:** theme-aurora.css (1450 KB), DFASalesCalculatorSSJViewPR.js (744 KB) should be split or optimized
- **DOM Query Cost:** Multiple `$()` selectors in ShowUI could impact rendering performance
- **Network Latency:** Every Business Service call is a roundtrip to Siebel server; consider batching
- **CSS Parsing:** Large theme files parsed on every page load

### Scalability Notes

- No backend scalability concerns (static assets)
- Browser-side performance degrades with large files and complex DOM queries
- Multiple concurrent dialogs/popups could impact memory

