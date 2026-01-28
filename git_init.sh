#!/bin/bash
# Git Repository Initialization Script
# Run this to quickly set up your Git repository

echo "════════════════════════════════════════════════════════"
echo "   🦡 Ratel Movement Ibadan - Git Setup"
echo "════════════════════════════════════════════════════════"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first:"
    echo "   Mac: brew install git"
    echo "   Ubuntu: sudo apt-get install git"
    echo "   Windows: Download from https://git-scm.com"
    exit 1
fi

echo "✅ Git is installed: $(git --version)"
echo ""

# Check if already initialized
if [ -d .git ]; then
    echo "⚠️  Git repository already exists!"
    read -p "Do you want to reinitialize? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 0
    fi
    rm -rf .git
fi

# Initialize Git
echo "📦 Initializing Git repository..."
git init
echo ""

# Configure Git (if not already configured)
if [ -z "$(git config --global user.name)" ]; then
    echo "⚙️  Git user not configured. Let's set it up:"
    read -p "Enter your name: " name
    read -p "Enter your email: " email
    git config --global user.name "$name"
    git config --global user.email "$email"
    echo "✅ Git configured!"
else
    echo "✅ Git already configured:"
    echo "   Name: $(git config --global user.name)"
    echo "   Email: $(git config --global user.email)"
fi
echo ""

# Rename branch to 'main' (modern convention)
echo "📝 Setting default branch to 'main'..."
git branch -M main
echo ""

# Add all files
echo "📂 Adding all files to Git..."
git add .
echo ""

# Show what will be committed
echo "📋 Files ready to commit:"
git status --short
echo ""

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Complete Ratel Movement Ibadan web application

- Full-stack application (Next.js 14 + Express.js)
- Complete backend API with authentication and authorization
- Frontend with all pages and components  
- 11-table database schema with Prisma ORM
- Comprehensive documentation (13 files)
- Ready for deployment
- 67+ files, ~8,500 lines of code"

echo ""
echo "════════════════════════════════════════════════════════"
echo "   ✅ Git Repository Initialized Successfully!"
echo "════════════════════════════════════════════════════════"
echo ""
echo "📊 Repository Status:"
git log --oneline
echo ""
echo "📁 Total files committed: $(git ls-files | wc -l)"
echo ""
echo "🚀 Next Steps:"
echo ""
echo "1️⃣  Create a repository on GitHub:"
echo "    https://github.com/new"
echo ""
echo "2️⃣  Connect to GitHub:"
echo "    git remote add origin https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git"
echo ""
echo "3️⃣  Push to GitHub:"
echo "    git push -u origin main"
echo ""
echo "📖 Full guide: See GIT_SETUP_GUIDE.md"
echo ""
