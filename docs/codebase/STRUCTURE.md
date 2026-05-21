# Directory Structure

## Core Sections (Required)

### 1) High-Level Layout

```
/
├── js/                          # JavaScript customizations for Siebel OpenUI
│   ├── *PR.js                   # Physical Renderer files (UI customization)
│   ├── *PM.js                   # Post Load scripts (business logic initialization)
│   ├── *.swt                     # Siebel Web Template files
│   ├── *.json                    # Configuration files (LOV, tooltips, etc.)
│   └── [330+ files]              # Custom applet handlers, utilities
├── css/                          # CSS stylesheets for theming and customization
│   ├── VHA*.css                  # VHA (Vertical) specific themes
│   ├── VFSUIAPP.css              # Specific app themes
│   ├── bootstrap.min.css          # Bootstrap framework
│   ├── jquery.jqplot.css          # Chart library styles
│   └── [74+ files]                # Theme and utility stylesheets
├── docs/                         # Documentation
│   ├── BA_specs/                 # Business requirement specs and mappings
│   │   ├── *-scenarios.md        # Gherkin-style test scenarios
│   │   ├── *-pseudocode.md       # Implementation pseudocode
│   │   ├── *-mappings.md         # Siebel object mappings
│   │   └── [12 feature specs]     # Features: customer-dashboard, sales-calculator, etc.
│   ├── BA_templates/             # Template documents for BA specs
│   └── codebase/                 # Codebase knowledge docs (this folder)
├── .github/                      # GitHub configuration
│   ├── agents/                   # AI agent definitions
│   │   └── brd.agent.md          # Business Requirements agent
│   ├── prompts/                  # Prompt templates
│   │   ├── Gherkin_template.md   # Gherkin scenario template
│   │   ├── Pseudocode_template.md # Implementation pseudocode template
│   │   └── agent-guidelines.md    # Guidelines for agents
│   └── skills/                   # Reusable workflow skills
│       ├── acquire-codebase-knowledge/
│       ├── code-tour/
│       ├── context-map/
│       └── prompt-optimizer/
└── README.md                     # Repository overview and deployment workflow

```

### 2) Directory Purposes

| Directory | Purpose | Key Files |
|-----------|---------|-----------|
| `js/` | Custom JavaScript implementations for Siebel OpenUI | ButtonWidth_PR.js, VHACustomerDashboardViewPR.js (596 KB), DFASalesCalculatorSSJViewPR.js (744 KB) |
| `css/` | Stylesheets for UI theming and responsive design | VHATheme.css (354 KB), theme-aurora.css (1450 KB), bootstrap.min.css (195 KB) |
| `docs/BA_specs/` | Business requirements, test scenarios, and implementation mappings | 4 feature areas: customer-dashboard, sales-calculator, recycle-bin-record-restoration, one-sq-coverage-check |
| `docs/codebase/` | Technical documentation (created by acquire-codebase-knowledge skill) | STACK.md, STRUCTURE.md, ARCHITECTURE.md, etc. |
| `.github/agents/` | AI agent configurations for automated documentation | brd.agent.md defines Business Requirements Agent |
| `.github/prompts/` | Prompt templates for consistent specification writing | Gherkin, Pseudocode, Agent Guidelines |
| `.github/skills/` | Reusable workflow automation skills | Code tour generation, context mapping, codebase knowledge acquisition |

### 3) Entry Points

**No application entry points** — this is a static asset deployment repository.

- Files are deployed directly to Siebel server without bundling or build
- Execution begins when Siebel OpenUI loads `.js` and `.css` files in browser
- Key file patterns:
  - `*PR.js` = Physical Renderer (UI enhancement scripts run during Siebel view rendering)
  - `*PM.js` = Post-load scripts (initialization logic run after Siebel controls load)
  - `*PostLoad.js` = Application-wide post-load initialization

### 4) Naming Conventions

| Pattern | Purpose | Example | Evidence |
|---------|---------|---------|----------|
| `VHA*PR.js` | VHA (Vertical Housing Authority) Physical Renderer for custom UI | VHACustomerDashBrd.css, VHACustomerDashboardViewPR.js | [js/ directory](../../js) |
| `VF*PR.js` | VF (Verizon/Fleet) Physical Renderer | VFAccountContactListAppletTBUIPR.js | [js/ directory](../../js) |
| `VFSUI*PR.js` | Verizon FSUI specific renderers | VFSUIActivitiesAlignmentPR.js | [js/ directory](../../js) |
| `VFSPSxxx.js` | Verizon SPS (Sales Provisioning System) specific files | VFSPSCustomerDetailsPR.js | [js/ directory](../../js) |
| `*SSJ.js` / `*SSJ.css` | Shared Service Journey files | DFASalesCalculatorSSJViewPR.js (744 KB), VHASalesCalcSSJ.css (182 KB) | [js/ directory](../../js) |
| `*Template.js` | Template generators | DFASalesCalculatorSSJTemplate.js | [js/ directory](../../js) |
| Theme files | CSS theme overrides | `VHATheme.css`, `theme-aurora.css`, `theme_VFSUI.js` | [css/ directory](../../css) |

### 5) Non-Obvious Directories

| Directory | Purpose | Note |
|-----------|---------|------|
| `.github/skills/` | Reusable automation workflows | Contains Python scripts for scanning, tour generation, and prompt optimization |
| `docs/BA_specs/` | Single source of truth for feature requirements | Generated by BRD agent; contains Gherkin scenarios and implementation mappings |
| `docs/BA_templates/` | Reusable templates | Houses templates used by BA_specs generation |

### 6) Evidence

- [Workspace structure scan](../../docs/codebase/.codebase-scan.txt) - DIRECTORY TREE section
- [README.md](../../README.md)
- [js/ directory listing](../../js)
- [css/ directory listing](../../css)
- [docs/BA_specs/ directory listing](../../docs/BA_specs)

## Extended Sections (Optional)

### Large Files (Complexity Indicators)

| File | Size | Note |
|------|------|------|
| css/theme-aurora.css | 1450.4 KB | Large theme file — likely contains extensive CSS overrides |
| js/DFASalesCalculatorSSJViewPR.js | 744.3 KB | Large Physical Renderer — complex UI logic |
| js/core-siebel_del.js | 629.1 KB | Legacy or framework file name suggests deletion candidate ([TODO]) |
| js/VHATSUpgradeViewPR.js | 596.1 KB | Major view renderer — warrants performance review |
| js/VHASalesCalculatorSSJViewPR_DCareFixed.js | 449.6 KB | Fixed version suggests prior issues |

### High-Churn Areas (Last 90 days)

| Area | Change Count | Implication |
|------|-------------|-------------|
| `.github/agents/brd.agent.md` | 4 changes | Active agent development |
| `docs/BA_specs/` | 9 changes (3 features × 3 files each) | Rapid feature development |
| `.github/prompts/` | 5 changes | Iterating on specification processes |

