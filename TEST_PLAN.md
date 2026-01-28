# 🧪 Testing Guide - Ratel Movement Ibadan

## Pre-Testing Setup

Ensure both servers are running:
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

---

## 🎯 Test Plan Overview

### Priority Levels
- 🔴 **Critical** - Core functionality, must work
- 🟡 **Important** - Key features, should work
- 🟢 **Nice to have** - Enhancement features

---

## Test 1: 🔴 Database & Backend Setup

### Steps:
```bash
cd backend

# Test 1.1: Database connection
npx prisma db push

# Test 1.2: Seed data
npm run prisma:seed

# Test 1.3: View database (opens browser)
npx prisma studio
```

### Expected Results:
- ✅ Database migrations succeed
- ✅ Seed data loads (zones, users)
- ✅ Prisma Studio shows all tables with data

### Verify in Prisma Studio:
- Check `users` table has 3 users (admin, coordinator, volunteer)
- Check `zones` table has 15 zones
- Check `user_profiles` table has 3 profiles

---

## Test 2: 🔴 Backend API Health

### Test 2.1: Health Check
```bash
# Using curl (Mac/Linux)
curl http://localhost:3001/health

# Using PowerShell (Windows)
Invoke-WebRequest -Uri http://localhost:3001/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-28T...",
  "service": "Ratel Movement Ibadan API"
}
```

### Test 2.2: Get Zones (Public Endpoint)
```bash
curl http://localhost:3001/api/zones
```

**Expected Response:**
```json
{
  "zones": [
    { "id": 1, "name": "Bodija", ... },
    { "id": 2, "name": "Challenge", ... }
  ]
}
```

---

## Test 3: 🔴 User Authentication

### Test 3.1: Register New User

**Via Browser:**
1. Open: http://localhost:3000/auth/register
2. Fill form:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Phone: +2348012345678
   - Zone: Bodija
   - Password: test1234
   - Confirm Password: test1234
3. Click "Create Account"

**Expected Result:**
- ✅ Success toast message
- ✅ Redirected to dashboard
- ✅ User logged in automatically

**Via API (using curl):**
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test2@example.com",
    "phone": "+2348012345679",
    "password": "test1234",
    "zoneId": 1
  }'
```

### Test 3.2: Login

**Via Browser:**
1. Logout if logged in
2. Go to: http://localhost:3000/auth/login
3. Enter:
   - Email: admin@ratelibadan.org
   - Password: admin123
4. Click "Login"

**Expected Result:**
- ✅ Success toast
- ✅ Redirected to dashboard
- ✅ Navbar shows user name with dropdown

**Via API:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "emailOrPhone": "admin@ratelibadan.org",
    "password": "admin123"
  }'
```

**Save the token from response for next tests!**

### Test 3.3: Get Current User
```bash
# Replace YOUR_TOKEN with actual token from login
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Expected Response:**
```json
{
  "id": 1,
  "email": "admin@ratelibadan.org",
  "firstName": "Admin",
  "role": "ADMIN",
  ...
}
```

---

## Test 4: 🔴 Event Management

### Test 4.1: View Events List

**Via Browser:**
1. Go to: http://localhost:3000/events
2. Try filters:
   - Status: Upcoming
   - Zone: Bodija

**Expected Result:**
- ✅ Events display (empty if none created)
- ✅ Filters work
- ✅ Responsive layout

### Test 4.2: Create Event (Admin Only)

**Via Browser:**
1. Login as admin
2. Go to: http://localhost:3000/admin
3. Click "Create Event"
4. Fill form:
   - Title: "February 2026 Cleanup - Test"
   - Description: "Testing event creation"
   - Category: Community Cleanup
   - Zone: Bodija
   - Date: Select future date
   - Start Time: 07:00
   - End Time: 12:00
   - Meeting Point: "Bodija Market"
5. Click "Create Event"

**Expected Result:**
- ✅ Success message
- ✅ Redirected to admin dashboard
- ✅ Event appears in admin dashboard

**Via API:**
```bash
curl -X POST http://localhost:3001/api/events \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "March Cleanup - Bodija",
    "description": "Monthly cleanup",
    "category": "Community Cleanup",
    "zoneId": 1,
    "eventDate": "2026-03-28",
    "startTime": "07:00",
    "endTime": "12:00",
    "meetingPoint": "Bodija Market Junction"
  }'
```

### Test 4.3: Register for Event

**Via Browser:**
1. Login as volunteer (aisha.o@example.com / admin123)
2. Go to: http://localhost:3000/events
3. Click on an event
4. Click "Register for Event"

**Expected Result:**
- ✅ Success message
- ✅ Button changes to "You're registered"
- ✅ Registration count increases

### Test 4.4: View My Events

**Via Browser:**
1. Go to: http://localhost:3000/dashboard
2. Check "My Events" section

**Expected Result:**
- ✅ Registered events show up
- ✅ Shows registration status
- ✅ Shows event details

---

## Test 5: 🟡 User Dashboard & Stats

### Test 5.1: View Dashboard

**Via Browser:**
1. Login as any user
2. Go to: http://localhost:3000/dashboard

**Expected Elements:**
- ✅ Welcome message with name
- ✅ 4 stat cards (Events, Hours, Level, Photos)
- ✅ "My Events" section
- ✅ Quick action cards

### Test 5.2: View Personal Stats

**Via API:**
```bash
curl http://localhost:3001/api/users/me/stats \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Expected Response:**
```json
{
  "totalEvents": 0,
  "totalHours": 0,
  "level": 1,
  "badges": [],
  "totalRegistrations": 1,
  "totalAttended": 0,
  "attendanceRate": "0",
  "photosUploaded": 0
}
```

---

## Test 6: 🟡 Admin Dashboard

### Test 6.1: Access Admin Dashboard

**Via Browser:**
1. Login as admin
2. Go to: http://localhost:3000/admin

**Expected Result:**
- ✅ Overview stats displayed
- ✅ Recent events listed
- ✅ Recent requests listed
- ✅ Quick action cards visible

### Test 6.2: Admin Permissions

**Test Role Protection:**
1. Logout
2. Login as volunteer (aisha.o@example.com)
3. Try to access: http://localhost:3000/admin

**Expected Result:**
- ✅ Redirected to regular dashboard
- ✅ Cannot access admin pages

---

## Test 7: 🟡 Photo Gallery

### Test 7.1: View Gallery

**Via Browser:**
1. Go to: http://localhost:3000/gallery

**Expected Result:**
- ✅ Page loads (empty if no photos)
- ✅ Grid layout responsive
- ✅ Upload button visible when logged in

### Test 7.2: Upload Photo (Requires Cloudinary)

**Prerequisites:**
- Cloudinary account configured in backend .env

**Via Browser:**
1. Login
2. Go to gallery
3. Click "Upload Photo"
4. Select image
5. Add caption (optional)
6. Submit

**Expected Result:**
- ✅ Upload progress indicator
- ✅ Photo appears in gallery
- ✅ Success message

---

## Test 8: 🟡 Analytics & Statistics

### Test 8.1: Homepage Stats

**Via Browser:**
1. Go to: http://localhost:3000
2. Scroll to "Our Impact" section

**Expected Result:**
- ✅ Live statistics display
- ✅ Numbers animate
- ✅ Stats match database

### Test 8.2: Get Analytics via API

```bash
# Overview stats
curl http://localhost:3001/api/analytics/overview

# Zone stats
curl http://localhost:3001/api/analytics/zones
```

---

## Test 9: 🟢 Community Requests

### Test 9.1: Submit Request (Public)

**Via Browser:**
1. Go to: http://localhost:3000/request
2. Fill form:
   - Name: Community Member
   - Phone: +2348012345678
   - Email: member@example.com
   - Zone: Bodija
   - Location: 123 Main Street
   - Issue Type: Drainage Blockage
   - Description: Blocked drainage causing flooding
   - Urgency: High
3. Submit

**Expected Result:**
- ✅ Success message
- ✅ Tracking ID provided
- ✅ Can track status

**Via API:**
```bash
curl -X POST http://localhost:3001/api/requests \
  -H "Content-Type: application/json" \
  -d '{
    "requesterName": "Test User",
    "requesterPhone": "+2348012345678",
    "requesterEmail": "test@example.com",
    "zoneId": 1,
    "location": "123 Test Street",
    "issueType": "Drainage Blockage",
    "description": "Testing request submission",
    "urgency": "MEDIUM"
  }'
```

---

## Test 10: 🟡 Mobile Responsiveness

### Test on Different Screen Sizes:

**Desktop (1920x1080):**
- ✅ Full navbar with all links
- ✅ Multi-column layouts
- ✅ Proper spacing

**Tablet (768x1024):**
- ✅ Adjusted grid layouts
- ✅ Readable text
- ✅ Touch-friendly buttons

**Mobile (375x667):**
- ✅ Hamburger menu
- ✅ Single column layouts
- ✅ Stack cards vertically
- ✅ Forms fit screen

**How to Test:**
1. Open Chrome DevTools (F12)
2. Click device toolbar icon
3. Select different devices
4. Navigate through pages

---

## Test 11: 🟢 Navigation & Routing

### Test All Routes:

**Public Routes:**
- ✅ / (homepage)
- ✅ /events (event listing)
- ✅ /events/[id] (event detail)
- ✅ /gallery (photo gallery)
- ✅ /about (if created)
- ✅ /auth/login
- ✅ /auth/register

**Protected Routes (require login):**
- ✅ /dashboard (user dashboard)
- ✅ /profile (user profile)
- ✅ /admin (admin dashboard - admin only)
- ✅ /admin/events/create (create event - coordinator+)

**Test Protection:**
1. Logout
2. Try accessing /dashboard
3. Should redirect to /auth/login

---

## Test 12: 🟡 Form Validation

### Test Registration Form:

**Invalid Email:**
- Input: "notanemail"
- Expected: Error message

**Short Password:**
- Input: "123"
- Expected: "Min 8 characters" error

**Phone Format:**
- Input: "12345"
- Expected: Invalid format error

**Missing Required Fields:**
- Leave fields empty
- Expected: "Required" errors

---

## Performance Tests

### Load Time Tests:

```bash
# Test homepage load time
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:3000

# curl-format.txt contents:
# time_total: %{time_total}
```

**Expected Results:**
- ✅ Homepage loads < 2 seconds
- ✅ API responses < 500ms
- ✅ Database queries < 100ms

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to database"
**Solution:**
```bash
# Check PostgreSQL status
pg_isready

# Restart if needed
brew services restart postgresql  # Mac
sudo service postgresql restart    # Linux
```

### Issue: "Port 3000 already in use"
**Solution:**
```bash
npx kill-port 3000
```

### Issue: "Module not found"
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Prisma Client not generated"
**Solution:**
```bash
cd backend
npx prisma generate
```

---

## 📊 Testing Checklist

Copy this checklist to track your testing:

```
Backend Tests:
[ ] Database connection works
[ ] Seed data loads successfully
[ ] Health endpoint responds
[ ] API endpoints accessible

Authentication Tests:
[ ] User can register
[ ] User can login
[ ] JWT token works
[ ] Protected routes blocked when not logged in
[ ] Role permissions enforced

Event Tests:
[ ] Events list displays
[ ] Event detail page loads
[ ] Admin can create event
[ ] User can register for event
[ ] Registration shows in dashboard

Dashboard Tests:
[ ] User dashboard loads
[ ] Stats display correctly
[ ] My events show up
[ ] Admin dashboard accessible (admin only)

Gallery Tests:
[ ] Gallery page loads
[ ] Photos display (if any)
[ ] Upload works (with Cloudinary)

Analytics Tests:
[ ] Homepage stats work
[ ] API returns analytics data

Mobile Tests:
[ ] Mobile menu works
[ ] Pages responsive
[ ] Forms usable on mobile
[ ] Touch targets adequate

Performance Tests:
[ ] Pages load quickly
[ ] API responses fast
[ ] No console errors
```

---

## 🎯 Next Steps After Testing

1. ✅ Document any bugs found
2. ✅ Test on real devices
3. ✅ Add more test events
4. ✅ Invite beta users
5. ✅ Monitor error logs
6. ✅ Prepare for production

---

Happy Testing! 🦡
