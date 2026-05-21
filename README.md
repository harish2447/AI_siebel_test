# Siebel Release - Static Assets Deployment

This repository hosts JavaScript and CSS files for deployment to a Siebel application server.

## ⚠️ CRITICAL: Never Deploy Files Directly to the Server
- All deployments MUST go through this GitHub workflow
- Manual deployments bypass version control and will be overwritten
- ALWAYS use the PR merge workflow for all deployments

## 🚀 How It Works

1. Create a feature branch from `main`
2. Add/modify files in `js/` or `css/` folders
3. Create Pull Request and get approval
4. Merge PR → Automatic deployment triggers
5. Monitor deployment in `Actions` tab

**What Gets Deployed:**
- Added/Modified files → Copied to destination
- Deleted files → Removed from destination
- Renamed files → Old deleted, new copied

## 📝 Quick Start

```bash
# Create feature branch
git checkout -b feature/my-changes

# Add or modify files
echo "/* New styles */" > css/new-styles.css

# Commit and push
git add css/new-styles.css
git commit -m "Add new styles"
git push origin feature/my-changes

# Create PR on GitHub, get approval, merge
# Deployment happens automatically
```

## ⚙️ Configuration

**Repository Variables** (Settings → Secrets and variables → Actions → Variables):
- `JS_DEST_PATH`: Destination path for JavaScript files
- `CSS_DEST_PATH`: Destination path for CSS files

## 🐛 Troubleshooting

**Workflow doesn't trigger:**
- Files must be in `js/*.js` or `css/*.css` (flat structure only)
- PR must be merged to `main` branch

**Deployment fails:**
- Verify self-hosted runner is online
- Check repository variables are configured correctly
- Ensure runner has write permissions to destination paths
- Review workflow logs in Actions tab

## 📊 Features

✅ Incremental deployment (only changed files)  
✅ Handles add/modify/delete/rename operations  
✅ Concurrency control prevents conflicts  
✅ GitHub Compare API for change detection  
✅ Job summary shows deployment results

---

**License:** Internal project for Siebel application deployment
