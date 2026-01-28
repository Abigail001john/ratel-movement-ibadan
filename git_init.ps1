# Git Repository Initialization Script (PowerShell)
# Run this to quickly set up your Git repository

Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host "   🦡 Ratel Movement Ibadan - Git Setup" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host ""

# Check if git is installed
try {
    $gitVersion = git --version
    Write-Host "✅ Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed. Please install Git first:" -ForegroundColor Red
    Write-Host "   Download from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}
Write-Host ""

# Check if already initialized
if (Test-Path .git) {
    Write-Host "⚠️  Git repository already exists!" -ForegroundColor Yellow
    $response = Read-Host "Do you want to reinitialize? (y/N)"
    if ($response -ne 'y' -and $response -ne 'Y') {
        exit 0
    }
    Remove-Item -Recurse -Force .git
}

# Initialize Git
Write-Host "📦 Initializing Git repository..." -ForegroundColor Cyan
git init
Write-Host ""

# Configure Git (if not already configured)
$userName = git config --global user.name
if ([string]::IsNullOrEmpty($userName)) {
    Write-Host "⚙️  Git user not configured. Let's set it up:" -ForegroundColor Yellow
    $name = Read-Host "Enter your name"
    $email = Read-Host "Enter your email"
    git config --global user.name $name
    git config --global user.email $email
    Write-Host "✅ Git configured!" -ForegroundColor Green
} else {
    Write-Host "✅ Git already configured:" -ForegroundColor Green
    Write-Host "   Name: $(git config --global user.name)"
    Write-Host "   Email: $(git config --global user.email)"
}
Write-Host ""

# Rename branch to 'main'
Write-Host "📝 Setting default branch to 'main'..." -ForegroundColor Cyan
git branch -M main
Write-Host ""

# Add all files
Write-Host "📂 Adding all files to Git..." -ForegroundColor Cyan
git add .
Write-Host ""

# Show what will be committed
Write-Host "📋 Files ready to commit:" -ForegroundColor Cyan
git status --short
Write-Host ""

# Create initial commit
Write-Host "💾 Creating initial commit..." -ForegroundColor Cyan
git commit -m "Initial commit: Complete Ratel Movement Ibadan web application

- Full-stack application (Next.js 14 + Express.js)
- Complete backend API with authentication and authorization
- Frontend with all pages and components
- 11-table database schema with Prisma ORM
- Comprehensive documentation (13 files)
- Ready for deployment
- 67+ files, ~8,500 lines of code"

Write-Host ""
Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host "   ✅ Git Repository Initialized Successfully!" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Repository Status:" -ForegroundColor Cyan
git log --oneline
Write-Host ""
Write-Host "📁 Total files committed: $((git ls-files | Measure-Object).Count)" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1️⃣  Create a repository on GitHub:" -ForegroundColor White
Write-Host "    https://github.com/new" -ForegroundColor Cyan
Write-Host ""
Write-Host "2️⃣  Connect to GitHub:" -ForegroundColor White
Write-Host "    git remote add origin https://github.com/YOUR-USERNAME/ratel-movement-ibadan.git" -ForegroundColor Cyan
Write-Host ""
Write-Host "3️⃣  Push to GitHub:" -ForegroundColor White
Write-Host "    git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "📖 Full guide: See GIT_SETUP_GUIDE.md" -ForegroundColor Yellow
Write-Host ""
