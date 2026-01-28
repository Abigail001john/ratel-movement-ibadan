# ⚡ Quick Start Testing Guide

## 🚀 Start Both Servers

### Terminal 1 - Backend
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

**Expected Output:**
```
🦡 Ratel Movement Ibadan API running on port 3001
Environment: development
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

**Expected Output:**
```
✓ Ready in Xms
○ Local: http://localhost:3000
```

---

## ✅ 5-Minute Feature Test

### Test 1: Homepage (1 min)
1. Open: http://localhost:3000
2. ✅ Check: Hero section displays
3. ✅ Check: Statistics show (may be zeros)
4. ✅ Check: Navigation works
5. ✅ Check: Footer appears

### Test 2: User Registration (2 min)
1. Click "Join Now" or go to: http://localhost:3000/auth/register
2. Fill form:
   - First Name: **Test**
   - Last Name: **User**
   - Email: **test@example.com**
   - Phone: **+2348012345678**
   - Zone: **Bodija**
   - Password: **test1234**
3. Click "Create Account"
4. ✅ Should redirect to dashboard
5. ✅ Should show welcome message

### Test 3: View Events (1 min)
1. Go to: http://localhost:3000/events
2. ✅ Page loads (may be empty)
3. ✅ Filters work
4. ✅ Responsive design

### Test 4: Admin Access (1 min)
1. Logout (click your name → Logout)
2. Login with: **admin@ratelibadan.org** / **admin123**
3. Go to: http://localhost:3000/admin
4. ✅ Admin dashboard shows
5. ✅ Statistics display
6. Click "Create Event"
7. ✅ Form appears

---

## 🧪 API Tests (2 minutes)

### Windows (PowerShell)
```powershell
# Test 1: Health Check
Invoke-WebRequest http://localhost:3001/health

# Test 2: Get Zones
Invoke-WebRequest http://localhost:3001/api/zones

# Test 3: Get Analytics
Invoke-WebRequest http://localhost:3001/api/analytics/overview
```

### Mac/Linux (Terminal)
```bash
# Test 1: Health Check
curl http://localhost:3001/health

# Test 2: Get Zones  
curl http://localhost:3001/api/zones

# Test 3: Get Analytics
curl http://localhost:3001/api/analytics/overview
```

**All should return JSON data!**

---

## 🎨 Quick Customization (5 minutes)

### Change Brand Colors

**File:** `frontend/tailwind.config.js`

Find and change these lines:
```javascript
primary: {
  DEFAULT: '#2D5016',  // 👈 Change this to your color
  // ...
},
secondary: {
  DEFAULT: '#FF6B35',  // 👈 Change this to your color
  // ...
}
```

**Example colors:**
- Blue: `#1E40AF`
- Purple: `#7C3AED`
- Teal: `#0D9488`
- Red: `#DC2626`

**After changing:**
```bash
# Restart frontend
# Press Ctrl+C in frontend terminal
npm run dev
```

### Update App Name

**File:** `frontend/src/components/layout/Navbar.tsx`

Line ~15:
```tsx
<span className="text-2xl font-bold text-primary">
  🦡 Your Name Here
</span>
<span className="ml-2 text-xl font-semibold text-gray-700">
  Your City
</span>
```

### Update Homepage Title

**File:** `frontend/src/components/home/Hero.tsx`

Line ~10:
```tsx
<h1 className="text-4xl md:text-6xl font-bold mb-6">
  Your Custom Headline Here
</h1>
<p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
  Your custom description here! 
</p>
```

---

## 🔍 Troubleshooting

### Backend won't start?
```bash
# Check if PostgreSQL is running
# Mac: 
brew services list | grep postgresql

# Windows:
# Check Services app for PostgreSQL

# Check port 3001
npx kill-port 3001
```

### Frontend won't start?
```bash
# Check port 3000
npx kill-port 3000

# Clear node_modules
rm -rf node_modules package-lock.json
npm install
```

### Database errors?
```bash
cd backend
npx prisma generate
npx prisma migrate reset  # Warning: Deletes all data!
npm run prisma:seed
```

### Can't login?
Default credentials:
- Admin: `admin@ratelibadan.org` / `admin123`
- Volunteer: `aisha.o@example.com` / `admin123`

---

## 📱 Mobile Testing

### Chrome DevTools
1. Press F12
2. Click device icon (📱)
3. Select "iPhone 12 Pro"
4. Navigate through pages

**Check:**
- ✅ Hamburger menu works
- ✅ Forms fit screen
- ✅ Buttons are tap-friendly
- ✅ Text is readable

---

## ✨ What's Working

After setup, you have:
- ✅ User registration & login
- ✅ Event listing & details
- ✅ User dashboard with stats
- ✅ Admin dashboard
- ✅ Photo gallery
- ✅ Analytics on homepage
- ✅ Mobile responsive design
- ✅ Role-based access control

---

## 🎯 Next Actions

**For Testing:**
1. Read: `TEST_PLAN.md` (comprehensive tests)
2. Create test events as admin
3. Register for events as volunteer
4. Test on mobile device

**For Customization:**
1. Read: `BRANDING_GUIDE.md` (detailed guide)
2. Change colors in tailwind.config.js
3. Update app name and content
4. Add your logo
5. Customize homepage sections

**For Deployment:**
1. Read: `DEPLOYMENT.md`
2. Set up Supabase (database)
3. Deploy backend to Render
4. Deploy frontend to Vercel

---

## 📚 Full Documentation

- `README.md` - Complete documentation
- `SETUP_GUIDE.md` - Detailed setup
- `TEST_PLAN.md` - Comprehensive testing
- `BRANDING_GUIDE.md` - Design customization
- `API_DOCUMENTATION.md` - API reference
- `DEPLOYMENT.md` - Production deployment

---

**Everything working?** 🎉
- Create real events
- Invite team members
- Start customizing!

**Having issues?** 🐛
- Check console logs
- Review error messages
- Open an issue
