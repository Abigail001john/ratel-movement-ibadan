# 🔧 Git Repository Setup Guide

## Quick Setup (5 minutes)

### Step 1: Initialize Git Repository

```bash
# Make sure you're in the project root directory
cd ratel-movement-ibadan

# Initialize Git
git init

# Check status
git status
```

### Step 2: Configure Git (First Time Only)

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

### Step 3: Stage All Files

```bash
# Add all files to staging
git add .

# Check what will be committed
git status
```

**You should see:**
```
✅ backend/
✅ frontend/
✅ Documentation files (.md)
✅ Configuration files

❌ node_modules/ (ignored)
❌ .env files (ignored)
❌ .next/ (ignored)
```

### Step 4: Create Initial Commit

```bash
# Commit all files
git commit -m "Initial commit: Complete Ratel Movement Ibadan web application

- Full-stack application (Next.js + Express.js)
- Complete backend API with authentication
- Frontend with all pages and components
- Comprehensive documentation
- Database schema and migrations
- Ready for deployment"

# Verify commit
git log --oneline
```

---

## Option A: GitHub (Recommended)

### Create Repository on GitHub

1. **Go to GitHub:** https://github.com
2. **Sign in** or create account
3. **Click** the "+" icon → "New repository"
4. **Fill in details:**
   - Repository name: `ratel-movement-ibadan`
   - Description: `Web application for Ratel Movement Ibadan - Community cleanup coordination platform`
   - Visibility: Choose **Public** or **Private**
   - ⚠️ **DO NOT** check "Initialize with README" (we already have one)
5. **Click** "Create repository"

### Connect and Push to GitHub

```bash
# Add GitHub as remote
git remote add origin https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git

# Verify remote
git remote -v

# Push to GitHub (first time)
git push -u origin main

# OR if using 'master' branch
git push -u origin master
```

**If you get an error about branch name:**
```bash
# Rename branch to 'main' (GitHub default)
git branch -M main

# Then push again
git push -u origin main
```

### View on GitHub

Open: `https://github.com/YOUR-USERNAME/ratel-movement-ibadan`

You should see:
- ✅ All your files
- ✅ README.md displayed
- ✅ Folder structure
- ✅ Documentation

---

## Option B: GitLab

### Create Repository on GitLab

1. **Go to GitLab:** https://gitlab.com
2. **Sign in** or create account
3. **Click** "New project"
4. **Choose** "Create blank project"
5. **Fill in:**
   - Project name: `ratel-movement-ibadan`
   - Visibility: Choose level
   - ⚠️ **Uncheck** "Initialize repository with a README"
6. **Click** "Create project"

### Connect and Push to GitLab

```bash
# Add GitLab as remote
git remote add origin https://gitlab.com/YOUR-USERNAME/ratel-movement-ibadan.git

# Push to GitLab
git push -u origin main
```

---

## Option C: Bitbucket

### Create Repository on Bitbucket

1. **Go to Bitbucket:** https://bitbucket.org
2. **Sign in** or create account
3. **Click** "Create" → "Repository"
4. **Fill in:**
   - Repository name: `ratel-movement-ibadan`
   - Access level: Choose level
5. **Click** "Create repository"

### Connect and Push to Bitbucket

```bash
# Add Bitbucket as remote
git remote add origin https://YOUR-USERNAME@bitbucket.org/YOUR-USERNAME/ratel-movement-ibadan.git

# Push to Bitbucket
git push -u origin main
```

---

## Authentication Setup

### Option 1: HTTPS (Easier)

**GitHub Personal Access Token (Recommended):**

1. Go to: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (full control)
4. Copy the token
5. Use token as password when pushing

```bash
# Git will ask for username and password
# Username: your-github-username
# Password: paste-your-token-here
```

**Save credentials (optional):**
```bash
# Save credentials for 1 hour
git config --global credential.helper cache

# Save credentials permanently (use with caution)
git config --global credential.helper store
```

### Option 2: SSH (More Secure)

**Generate SSH Key:**

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Press Enter for default location
# Press Enter twice for no passphrase (or set one)

# Copy public key
# Mac/Linux:
cat ~/.ssh/id_ed25519.pub

# Windows (PowerShell):
type $env:USERPROFILE\.ssh\id_ed25519.pub
```

**Add to GitHub:**

1. Go to: GitHub → Settings → SSH and GPG keys
2. Click "New SSH key"
3. Paste your public key
4. Click "Add SSH key"

**Use SSH remote:**

```bash
# Change remote to SSH
git remote set-url origin git@github.com:YOUR-USERNAME/ratel-movement-ibadan.git

# Test connection
ssh -T git@github.com

# Push
git push -u origin main
```

---

## Common Git Commands

### Daily Workflow

```bash
# Check status
git status

# See changes
git diff

# Add specific file
git add filename.js

# Add all changes
git add .

# Commit changes
git commit -m "Description of changes"

# Push to remote
git push

# Pull latest changes
git pull
```

### Branching

```bash
# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# List branches
git branch

# Merge branch
git checkout main
git merge feature/new-feature

# Delete branch
git branch -d feature/new-feature
```

### Undoing Changes

```bash
# Discard changes in file
git checkout -- filename.js

# Unstage file
git reset HEAD filename.js

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### View History

```bash
# View commit history
git log

# View compact history
git log --oneline

# View graphical history
git log --graph --oneline --all
```

---

## Project-Specific Workflow

### Making Changes

```bash
# 1. Create feature branch
git checkout -b feature/add-donation-page

# 2. Make your changes
# Edit files...

# 3. Check what changed
git status
git diff

# 4. Stage changes
git add .

# 5. Commit with descriptive message
git commit -m "feat: Add donation page with Paystack integration"

# 6. Push to remote
git push origin feature/add-donation-page

# 7. Create Pull Request on GitHub
# (Use GitHub web interface)
```

### Commit Message Convention

Use prefixes for clarity:

```bash
# New feature
git commit -m "feat: Add user profile editing"

# Bug fix
git commit -m "fix: Resolve login redirect issue"

# Documentation
git commit -m "docs: Update setup guide"

# Code refactoring
git commit -m "refactor: Simplify event controller"

# Performance improvement
git commit -m "perf: Optimize database queries"

# Testing
git commit -m "test: Add unit tests for auth"

# UI/Styling
git commit -m "style: Update button colors"

# Configuration
git commit -m "chore: Update dependencies"
```

---

## Protecting Your Secrets

### ⚠️ IMPORTANT: Never Commit

```
❌ .env files
❌ API keys
❌ Database passwords
❌ JWT secrets
❌ node_modules/
❌ build/ folders
```

### ✅ Already Protected

The `.gitignore` file is configured to exclude:
- All `.env` files
- `node_modules/`
- Build outputs
- Temporary files

### If You Accidentally Commit Secrets

```bash
# Remove file from Git (keep local copy)
git rm --cached .env

# Commit the removal
git commit -m "Remove .env file from Git"

# Push changes
git push

# ⚠️ IMPORTANT: Rotate any exposed secrets!
# Change passwords, regenerate API keys, etc.
```

---

## Collaboration Setup

### Adding Collaborators (GitHub)

1. Go to repository on GitHub
2. Click "Settings" → "Collaborators"
3. Click "Add people"
4. Enter username/email
5. Send invitation

### Team Workflow

```bash
# 1. Always pull before starting work
git pull origin main

# 2. Create feature branch
git checkout -b feature/your-feature

# 3. Make changes and commit
git add .
git commit -m "feat: Your feature"

# 4. Push your branch
git push origin feature/your-feature

# 5. Create Pull Request on GitHub
# 6. Team reviews and merges
```

---

## Useful GitHub Features

### GitHub Actions (CI/CD)

Create `.github/workflows/test.yml`:

```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: cd backend && npm install
      - run: cd backend && npm test
```

### GitHub Pages (Documentation)

Your documentation is ready to be published with GitHub Pages!

1. Go to: Repository → Settings → Pages
2. Source: Deploy from branch
3. Branch: main → /docs (or root)
4. Save

Documentation will be live at: `https://YOUR-USERNAME.github.io/ratel-movement-ibadan/`

### Issues and Projects

- **Issues:** Track bugs and feature requests
- **Projects:** Organize tasks with Kanban boards
- **Discussions:** Community discussions

---

## Backup Strategy

### Multiple Remotes

```bash
# Add multiple backups
git remote add backup https://gitlab.com/YOUR-USERNAME/ratel-movement-ibadan.git

# Push to all remotes
git push origin main
git push backup main

# Or push to all at once
git remote add all https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git
git remote set-url --add --push all https://gitlab.com/YOUR-USERNAME/ratel-movement-ibadan.git
git push all main
```

---

## Troubleshooting

### Issue: "Permission denied"

```bash
# Check remote URL
git remote -v

# Use HTTPS instead of SSH
git remote set-url origin https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git
```

### Issue: "Updates were rejected"

```bash
# Pull first, then push
git pull origin main --rebase
git push origin main
```

### Issue: "Failed to push some refs"

```bash
# Force push (use carefully)
git push -f origin main

# Or pull and merge
git pull origin main
git push origin main
```

### Issue: Large file size warning

```bash
# Check large files
git ls-files --size | sort -n -r | head -10

# Remove large file from history
git filter-branch --tree-filter 'rm -f path/to/large/file' HEAD
```

---

## Next Steps

1. ✅ Initialize Git repository
2. ✅ Create initial commit
3. ✅ Push to GitHub/GitLab/Bitbucket
4. ✅ Share repository URL with team
5. ✅ Set up collaboration workflow
6. ✅ Configure CI/CD (optional)
7. ✅ Start developing!

---

## Quick Reference

```bash
# Most used commands
git status              # Check what's changed
git add .               # Stage all changes
git commit -m "msg"     # Commit changes
git push                # Push to remote
git pull                # Pull from remote
git log --oneline       # View history
git branch              # List branches
```

---

**Repository is ready!** 🎉

Your code is now:
- ✅ Version controlled
- ✅ Backed up to cloud
- ✅ Easy to share
- ✅ Ready for collaboration
- ✅ Protected from data loss
