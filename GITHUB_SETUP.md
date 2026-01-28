# 🚀 GitHub Setup - Complete Walkthrough

## 🎯 What You'll Achieve

By the end of this guide, you'll have:
- ✅ Git repository initialized
- ✅ Code committed locally
- ✅ Repository created on GitHub
- ✅ Code pushed to GitHub
- ✅ Shareable repository URL

**Estimated Time:** 10-15 minutes

---

## 📋 Prerequisites

- ✅ Git installed on your computer
- ✅ GitHub account (free): https://github.com/signup

**Check if Git is installed:**
```bash
git --version
```

If not installed:
- **Windows:** https://git-scm.com/download/win
- **Mac:** `brew install git`
- **Linux:** `sudo apt-get install git`

---

## Part 1: Initialize Local Repository (5 minutes)

### Option A: Use Automated Script (Easiest) ⭐

**Windows (PowerShell):**
```powershell
# Run the script
.\git_init.ps1

# Follow the prompts
```

**Mac/Linux (Terminal):**
```bash
# Make script executable
chmod +x git_init.sh

# Run the script
./git_init.sh

# Follow the prompts
```

**The script will:**
1. ✅ Initialize Git repository
2. ✅ Configure your name/email (if needed)
3. ✅ Add all files
4. ✅ Create initial commit
5. ✅ Show you next steps

### Option B: Manual Commands (Step by Step)

```bash
# 1. Initialize Git
git init

# 2. Configure Git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 3. Set default branch to 'main'
git branch -M main

# 4. Check what will be committed
git status

# 5. Add all files
git add .

# 6. Create initial commit
git commit -m "Initial commit: Complete Ratel Movement Ibadan web application"

# 7. Verify commit
git log --oneline
```

✅ **Your local repository is now ready!**

---

## Part 2: Create GitHub Repository (3 minutes)

### Step 1: Go to GitHub

Open your browser: **https://github.com/new**

(Or: GitHub → Click "+" icon → "New repository")

### Step 2: Fill in Repository Details

**Repository name:** `ratel-movement-ibadan`

**Description:** 
```
Web application for Ratel Movement Ibadan - Community cleanup coordination platform. Built with Next.js 14, Express.js, PostgreSQL, and Prisma ORM.
```

**Visibility:**
- ⚪ **Public** - Anyone can see this repository (recommended for open source)
- ⚫ **Private** - You choose who can see and commit

**Important:** ⚠️
- ❌ DO NOT check "Add a README file"
- ❌ DO NOT add .gitignore
- ❌ DO NOT choose a license

(We already have these files!)

### Step 3: Create Repository

Click the green **"Create repository"** button

---

## Part 3: Connect and Push to GitHub (2 minutes)

After creating the repository, GitHub shows you instructions. Follow these:

### Step 1: Add GitHub as Remote

Copy your repository URL from GitHub (looks like):
```
https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git
```

Then run:
```bash
# Add GitHub as remote origin
git remote add origin https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git

# Verify it was added
git remote -v
```

**You should see:**
```
origin  https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git (fetch)
origin  https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git (push)
```

### Step 2: Push to GitHub

```bash
# Push your code to GitHub
git push -u origin main
```

**First time?** GitHub will ask for authentication:

#### Authentication Option 1: Personal Access Token (Recommended)

1. **Create Token:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Give it a name: "Ratel Movement Ibadan"
   - Select scope: ✅ **repo** (full control of private repositories)
   - Click "Generate token"
   - **Copy the token!** (You won't see it again)

2. **Use Token:**
   - **Username:** your-github-username
   - **Password:** paste-your-token-here

3. **Save Credentials (Optional):**
   ```bash
   # Save for 1 hour
   git config --global credential.helper cache
   
   # Save permanently (use with caution on shared computers)
   git config --global credential.helper store
   ```

#### Authentication Option 2: GitHub CLI (Modern)

```bash
# Install GitHub CLI
# Windows: winget install GitHub.cli
# Mac: brew install gh
# Linux: See https://cli.github.com/

# Authenticate
gh auth login

# Follow the prompts (choose HTTPS and browser)
```

#### Authentication Option 3: SSH (Most Secure)

See `GIT_SETUP_GUIDE.md` for SSH setup instructions.

---

## Part 4: Verify Everything (1 minute)

### Check GitHub

Go to: `https://github.com/YOUR-USERNAME/ratel-movement-ibadan`

**You should see:**
- ✅ Your repository with all files
- ✅ README.md displayed on the homepage
- ✅ All folders (backend, frontend)
- ✅ All documentation files
- ✅ Commit history

### Check Locally

```bash
# View remote
git remote -v

# View commit history
git log --oneline

# Check status
git status
```

---

## 🎉 Success! Your Repository is Live

Your code is now:
- ✅ Version controlled with Git
- ✅ Backed up on GitHub
- ✅ Accessible from anywhere
- ✅ Ready for collaboration
- ✅ Protected from data loss

**Repository URL:**
```
https://github.com/YOUR-USERNAME/ratel-movement-ibadan
```

---

## 📤 Share Your Repository

### Share with Team

Send them the repository URL:
```
https://github.com/YOUR-USERNAME/ratel-movement-ibadan
```

**For public repositories:** Anyone can view and clone
**For private repositories:** You must add collaborators

### Add Collaborators (Private Repo)

1. Go to repository on GitHub
2. Click **Settings** → **Collaborators**
3. Click **"Add people"**
4. Enter their GitHub username or email
5. They'll receive an invitation

---

## 🔄 Daily Workflow (After Initial Setup)

### Making Changes

```bash
# 1. Check current status
git status

# 2. Make your changes (edit files)

# 3. See what changed
git diff

# 4. Add changes
git add .
# Or add specific files:
git add backend/src/controllers/event.controller.js

# 5. Commit with message
git commit -m "feat: Add donation feature"

# 6. Push to GitHub
git push
```

### Getting Latest Changes (Collaboration)

```bash
# Pull latest changes from GitHub
git pull origin main

# Or just
git pull
```

### Working on Features

```bash
# Create new branch
git checkout -b feature/donation-page

# Make changes, commit
git add .
git commit -m "Add donation page"

# Push branch to GitHub
git push origin feature/donation-page

# On GitHub: Create Pull Request
# Merge when ready
```

---

## 🛠 Common Tasks

### Update README.md

```bash
# Edit README.md in your editor

# Stage changes
git add README.md

# Commit
git commit -m "docs: Update README with new setup instructions"

# Push
git push
```

### Add New Files

```bash
# Create new file
touch backend/src/controllers/notification.controller.js

# Add to Git
git add backend/src/controllers/notification.controller.js

# Commit
git commit -m "feat: Add notification controller"

# Push
git push
```

### View History

```bash
# Full history
git log

# Compact history
git log --oneline

# Last 5 commits
git log --oneline -5

# With graph
git log --graph --oneline --all
```

---

## 🔒 Security Best Practices

### ✅ Do's

- ✅ Use `.gitignore` (already configured)
- ✅ Use environment variables for secrets
- ✅ Keep `.env` files private (not in Git)
- ✅ Use `.env.example` for templates
- ✅ Commit meaningful messages
- ✅ Pull before pushing
- ✅ Create branches for features

### ❌ Don'ts

- ❌ Never commit `.env` files
- ❌ Never commit API keys or passwords
- ❌ Never commit `node_modules/`
- ❌ Never force push to main branch
- ❌ Never commit sensitive data
- ❌ Never commit large binary files

### If You Accidentally Commit Secrets

```bash
# 1. Remove file from Git (keep local)
git rm --cached .env

# 2. Commit removal
git commit -m "Remove .env file"

# 3. Push
git push

# 4. IMPORTANT: Rotate the exposed secrets!
# Change passwords, regenerate API keys, etc.
```

---

## 📊 Repository Settings (Recommended)

### Enable Branch Protection

1. Go to: Repository → Settings → Branches
2. Click "Add rule"
3. Branch name pattern: `main`
4. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass
5. Save changes

### Add Repository Topics

1. Go to your repository homepage
2. Click ⚙️ (gear icon) next to "About"
3. Add topics:
   - `nextjs`
   - `nodejs`
   - `postgresql`
   - `prisma`
   - `community`
   - `nigeria`
   - `cleanup`
   - `volunteer`

### Create Repository Description

1. Click ⚙️ (gear icon) next to "About"
2. Add description and website
3. Check relevant boxes

---

## 🎨 Make Your Repository Stand Out

### Add Badges to README.md

```markdown
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D18-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)
```

### Add Screenshots

1. Take screenshots of your app
2. Add to `frontend/public/screenshots/`
3. Reference in README.md:
```markdown
## Screenshots

![Homepage](./frontend/public/screenshots/homepage.png)
![Dashboard](./frontend/public/screenshots/dashboard.png)
```

### Create a Project Board

1. Go to: Repository → Projects
2. Create new project
3. Add columns: To Do, In Progress, Done
4. Add issues/tasks

---

## 🚀 Next Level: GitHub Actions (CI/CD)

Create automated tests on every push:

**Create:** `.github/workflows/test.yml`

```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: 18
    
    - name: Install Backend Dependencies
      run: cd backend && npm install
    
    - name: Install Frontend Dependencies
      run: cd frontend && npm install
    
    - name: Lint Backend
      run: cd backend && npm run lint || echo "Linting skipped"
    
    - name: Lint Frontend
      run: cd frontend && npm run lint
```

Commit and push:
```bash
git add .github/workflows/test.yml
git commit -m "ci: Add GitHub Actions workflow"
git push
```

Now every push triggers automated checks!

---

## 📚 Resources

### Git Learning
- **Official Git Book:** https://git-scm.com/book
- **GitHub Guides:** https://guides.github.com/
- **Interactive Tutorial:** https://learngitbranching.js.org/

### GitHub Features
- **Issues:** Track bugs and features
- **Projects:** Organize work with Kanban boards
- **Discussions:** Community conversations
- **Wiki:** Documentation
- **Actions:** CI/CD automation
- **Pages:** Host documentation

---

## 🆘 Troubleshooting

### Problem: Can't push - "Permission denied"

**Solution 1:** Check remote URL
```bash
git remote -v
# Should be HTTPS or SSH
```

**Solution 2:** Check authentication
```bash
# Try HTTPS instead
git remote set-url origin https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git
```

### Problem: "Updates were rejected"

**Solution:** Pull first, then push
```bash
git pull origin main --rebase
git push
```

### Problem: Wrong files committed

**Solution:** Undo last commit (keep changes)
```bash
git reset --soft HEAD~1
# Fix .gitignore
git add .
git commit -m "Fix: Update gitignore"
```

### Problem: Need to change commit message

**Solution:** Amend last commit
```bash
git commit --amend -m "New commit message"
git push --force
```

---

## ✅ Checklist

Use this checklist to ensure everything is set up:

```
Local Setup:
[ ] Git installed and configured
[ ] Repository initialized (git init)
[ ] Files added (git add .)
[ ] Initial commit created
[ ] Default branch is 'main'

GitHub Setup:
[ ] GitHub account created
[ ] Repository created on GitHub
[ ] Remote added (git remote add origin)
[ ] Code pushed to GitHub (git push)
[ ] Repository appears on GitHub

Verification:
[ ] Can view repository on GitHub
[ ] README.md displays correctly
[ ] All files and folders visible
[ ] Commit history shows

Security:
[ ] .gitignore properly configured
[ ] No .env files in repository
[ ] No secrets committed
[ ] Personal access token saved securely

Documentation:
[ ] README.md updated with repository URL
[ ] GIT_SETUP_GUIDE.md reviewed
[ ] Team members can access (if applicable)

Next Steps:
[ ] Share repository URL with team
[ ] Set up branch protection (optional)
[ ] Enable GitHub Actions (optional)
[ ] Start developing!
```

---

## 🎉 Congratulations!

Your Ratel Movement Ibadan project is now:
- ✅ **Version controlled** - Track all changes
- ✅ **Cloud backed up** - Never lose your work
- ✅ **Collaboration ready** - Work with your team
- ✅ **Professionally hosted** - Shareable URL
- ✅ **Open source friendly** - Contribute to community

**Repository URL:**
```
https://github.com/YOUR-USERNAME/ratel-movement-ibadan
```

---

**Need help?** 
- Review: `GIT_SETUP_GUIDE.md`
- GitHub Docs: https://docs.github.com
- Open an issue on your repository

**Happy coding! 🦡**
