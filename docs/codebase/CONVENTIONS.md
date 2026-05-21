# Conventions

## Core Sections (Required)

### 1) File Naming

**JavaScript Files:**

| Pattern | Convention | Example | Evidence |
|---------|-----------|---------|----------|
| Physical Renderer | `<Feature><Name>PR.js` (PascalCase + PR suffix) | `ButtonWidth_PR.js`, `VHACustomerDashboardViewPR.js` | [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) |
| Post-Load Script | `<Feature>PostLoad.js` | `VFSPSPostLoad.js`, `VFOpenUIPayCorpPostLoad.js` | [js/VFSPSPostLoad.js](../../js/VFSPSPostLoad.js) |
| Physical Model | `<Feature><Name>PM.js` | `VFSPSPlayBarButtonsPM.js` | [js/VFSPSPlayBarButtonsPM.js](../../js/VFSPSPlayBarButtonsPM.js) |
| Siebel Web Template | `<Name>.swt` | `CCTaskViewTitle.swt`, `VFCCViewBasic.swt` | [js/CCTaskViewTitle.swt](../../js/CCTaskViewTitle.swt) |
| Utility / Helper | Descriptive name, often `<Vertical><Function>.js` | `VHAAppUtilities.js`, `VFCustomSiebelInterface.js` | [js/VFCustomSiebelInterface.js](../../js/VFCustomSiebelInterface.js) |
| Config / Data | Lowercase with underscores or camelCase + `.json` | `tooltiptext.json`, `DeviceImage.json`, `restricted-discounts.json` | [js/tooltiptext.json](../../js/tooltiptext.json) |

**CSS Files:**

| Pattern | Convention | Example | Evidence |
|---------|-----------|---------|----------|
| Vertical Theme | `<Vertical>Theme.css` | `VHATheme.css`, `VHA_Theme.css` | [css/VHATheme.css](../../css/VHATheme.css) |
| Feature Specific | `<Feature><Feature>.css` | `SSJFullFilment.css`, `SuggestionsAndInsights.css` | [css/SuggestionsAndInsights.css](../../css/SuggestionsAndInsights.css) |
| Theme Variants | `theme-<name>.css` | `theme-aurora.css` | [css/theme-aurora.css](../../css/theme-aurora.css) |
| Vendor Libs | `<library>.min.css` or `<library>.css` | `bootstrap.min.css`, `jquery.jqplot.css` | [css/bootstrap.min.css](../../css/bootstrap.min.css) |
| Login/Utility | Descriptive + lowercase | `login.css`, `sanitycheck.css` | [css/login.css](../../css/login.css) |

**Verticals / Brands (Prefixes):**
- `VHA` = Vertical Housing Authority
- `VF` = Verizon/Fleet
- `VFSPS` = Verizon Sales Provisioning System
- `VFSUI` = Verizon FSUI
- `VFSUIAPP` = Verizon FSUI App
- `VFSUIPCI` = Verizon FSUI PCI

### 2) Class/Function Naming

**JavaScript Class Naming:**

```javascript
// PascalCase for class names
function ButtonWidth_PR(pm) { /* constructor */ }  // Physical Renderer
function VHACustomerDashboardViewPR(pm) { }
function VHASmartAgentPopup() { }

// Static namespace pattern
SiebelAppFacade.ButtonWidth_PR = { /* ... */ };
VHACreateActivityPopup = { /* static methods */ };
```

**Method Naming:**

```javascript
// CamelCase for methods
ButtonWidth_PR.prototype.ShowUI = function() { /* ... */ };
VHACreateActivityPopup.DisplayActivityForm = function() { /* ... */ };
VHACreateActivityPopup.CreateActivity = function() { /* ... */ };
VHACreateActivityPopup.ShowMSISDNSearchPopup = function() { /* ... */ };

// Private-ish convention: leading underscore (rarely used)
// No strong evidence of `_` prefix, but implied for helper functions
```

**Variable Naming:**

```javascript
// CamelCase for instance variables
var siebConsts = SiebelJS.Dependency("SiebelApp.Constants");
var $itemsThatHasIdDuplicate = $("[id]").filter(function() { /* ... */ });
var sView = SiebelApp.S_App.GetActiveView();
var bc = sApplet.GetBusComp();
var Inputs = SiebelApp.S_App.NewPropertySet();
var Status = bc.GetFieldValue("Calc Billing Account Overdue Count");

// CONSTANT: UPPER_SNAKE_CASE (if constants defined)
// [TODO] No explicit constants detected; constants likely defined in Siebel config
```

**Event Handler Naming:**

```javascript
// Verb + context: OnXxxSelect, onXxxClick, etc.
function OnActivityCategorySelect(e, ui) { /* ... */ }
function OnActivityTypeSelect(e, ui) { /* ... */ }
.on("click", "#CreateActivityButton", { ctx: { ... } }, callback);
```

### 3) CSS Naming

**Class Naming Convention: BEM-like (Block-Element-Modifier)**

```css
/* Block */
.VHATheme { }
.VHACustomerDashboard { }
.VHACretActContainer { }

/* Element (Block__Element) */
.VHACretActForm { }
.VHACretActNotesSection { }
.VHACretActSection { }

/* Modifier */
.VHACretActSection1 { }  /* Alternative: suffix numbers */
.VHACretActSection2 { }
.VHADisplayNone { }      /* Utility class */
.VHAReadonly { }         /* State class */

/* Vertical-specific utilities */
.siebui-rtl-input-popup { }
.mceGridField { }        /* Shared Siebel class */
.ui-dialog-content { }   /* jQuery UI class */
```

**CSS Selectors:**

```css
/* ID-based targeting (not recommended but present) */
#MSISDN_Input { /* ... */ }
#ActivityCategory { /* ... */ }

/* Attribute selectors (preferred) */
[aria-label="Action Bar:Connect Prepaid"] { /* ... */ }

/* Pseudo-classes */
.siebui-ecfg-header-label:before { }
```

### 4) Linting and Formatting

**No linting or formatting config detected** ([evidence: scan output](../../docs/codebase/.codebase-scan.txt))

**Observed Code Style:**

| Aspect | Style | Evidence |
|--------|-------|----------|
| Indentation | 4 spaces (inconsistent; minified files have no indentation) | [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) - readable version uses 4 spaces |
| Line length | Long lines; not wrapped | [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) - single line 50+ KB |
| Semicolons | Present (mostly) | Standard JavaScript |
| Quotes | Double quotes `"` preferred | `"undefined"`, `"VHADisplayNone"` |
| Spacing | Around operators and in conditions | `if(typeof(SiebelAppFacade.ButtonWidth_PR)==="undefined")` |

**[TODO] Recommendation:** Consider adding `.eslintrc.json` and `.prettierrc` for consistency.

### 5) Import / Require / Module Organization

**Module Pattern (AMD - Asynchronous Module Definition):**

```javascript
// Siebel uses AMD/RequireJS-style modules
define("siebel/custom/ButtonWidth_PR", ["order!siebel/phyrenderer"], function(){
  // module code
  return ButtonWidth_PR;
});
```

**Dependency Injection:**

```javascript
// Siebel provides access to framework via global
var siebConsts = SiebelJS.Dependency("SiebelApp.Constants");
```

**Global Access Pattern:**

```javascript
// Direct access to Siebel globals (no module imports)
SiebelApp.S_App.GetActiveView();
SiebelAppFacade.PhysicalRenderer;
SiebelJS.Namespace("SiebelAppFacade.ButtonWidth_PR");
```

**No ES6 imports detected** — all code uses global namespacing and Siebel framework globals.

### 6) Error Handling

**Patterns Observed:**

```javascript
// User-facing alerts
if(Status == "Overdue") {
  alert("Overdue Account");
}

// Silent failures (no error handling)
var SelectedTemplate = VHAAppUtilities.GetConstants("VHACreateActivity_ActivityTemplate")
  .filter(function(a){ return $(ui.selected).html()===a.TemplateName });
// No check if array is empty or if GetConstants fails

// Callbacks with no error handling
VHAAppUtilities.CallBS("Service", "Method", Inputs, {
  onSuccess: function(output) { /* ... */ }
  // No onError defined
});
```

**[ASK USER]** What is the error-handling strategy for Business Service calls? Should failures be logged, retried, or silently ignored?

**[TODO]** Add global error handler to catch uncaught exceptions and prevent UI breakage.

### 7) Logging

**No logging framework detected** ([evidence: scan output](../../docs/codebase/.codebase-scan.txt) - no log4j, winston, or similar)

- Debugging likely via browser console (`console.log` - not observed but assumed)
- No structured logging or log aggregation
- [TODO] Consider adding a logging utility for debugging complex flows

### 8) Evidence

- [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) — File naming, class/method conventions
- [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) — Long file with multiple patterns
- [css/VFCustom.css](../../css/VFCustom.css) — CSS naming and selectors
- [docs/BA_specs/customer-dashboard-mappings.md](../../docs/BA_specs/customer-dashboard-mappings.md) — PR/PM naming mappings
- [.codebase-scan.txt](../../docs/codebase/.codebase-scan.txt) — No linting/formatting config

## Extended Sections (Optional)

### TypeScript / Type Checking

Not used. All code is vanilla JavaScript.

### Accessibility

**Observed ARIA usage:**

```javascript
$('[aria-label="Action Bar:Connect Prepaid"]').css("width", "150px");
```

- Some ARIA labels present but [TODO] unclear if comprehensive
- No automated a11y testing detected

### Deprecation Strategy

**No deprecation warnings observed.** [ASK USER] How are deprecated files/methods marked? (e.g., `_revert.js` files suggest manual tracking)

**Evidence of reversions:**
- `VFLaunchConnectFWAPR_revert.js` — suggests manual rollback tracking
- `VHASalesCalculatorSSJViewPR_DCareFixed.js` — suggests version tracking via naming
- `core-siebel_del.js` — filename suggests file marked for deletion

### Code Organization within Files

**Pattern: Namespace + IIFE + Direct registration**

```javascript
if(typeof(SiebelAppFacade.ButtonWidth_PR) === "undefined") {
  SiebelJS.Namespace("SiebelAppFacade.ButtonWidth_PR");
  define("siebel/custom/ButtonWidth_PR", ["order!siebel/phyrenderer"], function(){
    // Class definition
    return ButtonWidth_PR;
  });
}
```

- Guard against double-loading (if statement)
- Explicit namespace declaration
- AMD module wrapper
- Single return (class or utility object)

