# Technology Stack

## Core Sections (Required)

### 1) Runtime Summary

| Area | Value | Evidence |
|------|-------|----------|
| Primary language | JavaScript (330 files), CSS (74 files) | [.codebase-scan.txt](../../docs/codebase/.codebase-scan.txt) CODE METRICS section |
| Runtime + version | Static assets (no runtime) | [README.md](../../README.md) - deployed to Siebel application server |
| Package manager | None (static assets repo) | No `package.json`, `npm-shrinkwrap.json`, or equivalent manifest |
| Module/build system | Siebel OpenUI framework (browser-based) | [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) - uses `SiebelAppFacade`, `SiebelJS.Namespace` |

### 2) Production Frameworks and Dependencies

| Dependency | Version | Role in system | Evidence |
|------------|---------|----------------|----------|
| Siebel OpenUI Framework | Unversioned | Core UI framework for custom Physical Renderers and Post Load scripts | [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) - `SiebelAppFacade.PhysicalRenderer` |
| jQuery | Unversioned | DOM manipulation and AJAX calls | [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js) - `$()` syntax throughout |
| jQuery UI | Unversioned | Dialog, autocomplete, and widget components | [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js) - `.dialog()`, `.autocomplete()` |
| jQuery jqPlot | Unversioned | Charting library for data visualization | [css/jquery.jqplot.css](../../css/jquery.jqplot.css) included |
| Bootstrap | Minified | CSS grid and styling framework | [css/bootstrap.min.css](../../css/bootstrap.min.css) (195.9 KB) |

### 3) Development Toolchain

| Tool | Purpose | Evidence |
|------|---------|----------|
| GitHub Actions | CI/CD and automated deployment | [README.md](../../README.md) - "Merge PR → Automatic deployment triggers" |
| Python 3.8+ | Codebase scanning and metadata generation | [.github/skills/acquire-codebase-knowledge/scripts/scan.py](../../.github/skills/acquire-codebase-knowledge/scripts/scan.py) |

### 4) Key Commands

No build system. Assets are deployed directly to Siebel server via GitHub Actions:

```bash
# No build step - files are static
# Deployment is automated via GitHub Actions on PR merge to main
```

### 5) Environment and Config

- Config sources: GitHub Actions workflow (deployment paths in repository variables: `JS_DEST_PATH`, `CSS_DEST_PATH`)
- Required env vars: None at runtime; GitHub Actions requires self-hosted runner credentials
- Deployment/runtime constraints: 
  - Files must be in flat structure (`js/*.js` or `css/*.css` only)
  - Deployment uses self-hosted runner with write access to Siebel server
  - Only files in `js/` and `css/` directories trigger deployment

### 6) Evidence

- [README.md](../../README.md)
- [js/ButtonWidth_PR.js](../../js/ButtonWidth_PR.js)
- [js/VHACreateActivityPopup.js](../../js/VHACreateActivityPopup.js)
- [css/bootstrap.min.css](../../css/bootstrap.min.css)
- [.codebase-scan.txt](../../docs/codebase/.codebase-scan.txt)

## Extended Sections (Optional)

### Browser Compatibility

- Target: Siebel OpenUI compatible browsers (modern versions of Chrome, Firefox, Safari, Edge)
- Minified/transpiled libraries used; no ES6+ transpilation in custom code

### Deployment Architecture

- Files staged in local `js/` and `css/` directories
- Git branch → PR merge → automated workflow execution
- Self-hosted runner pulls changes and copies files to remote Siebel server
- Incremental deployment: only changed files copied (add/modify/delete/rename supported)
