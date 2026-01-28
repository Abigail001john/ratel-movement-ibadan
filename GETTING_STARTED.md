# 🦡 Getting Started - Ratel Movement Ibadan

Welcome! This guide will help you get the Ratel Movement Ibadan application up and running.

## 📚 Documentation Index

Choose the guide that fits your needs:

### For Developers
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Quick 15-minute setup guide ⚡
- **[README.md](README.md)** - Complete project documentation 📖
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Understand the codebase 📂
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - API reference 📡
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - How to contribute 🤝

### For Deployment
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment guide 🚀

## 🎯 What You'll Build

A full-stack web application featuring:
- ✅ User authentication (Register, Login, JWT)
- ✅ Event management (Create, View, Register)
- ✅ Photo gallery with uploads
- ✅ Community cleanup requests
- ✅ Admin dashboard with analytics
- ✅ User dashboard with statistics
- ✅ Mobile-responsive design
- ✅ Role-based access control

## 🛠 Tech Stack at a Glance

**Frontend:** Next.js 14 + React + TypeScript + Tailwind CSS  
**Backend:** Node.js + Express.js + Prisma ORM  
**Database:** PostgreSQL  
**Authentication:** JWT  

## ⚡ Quick Start (5 Commands)

```bash
# 1. Backend setup
cd backend && npm install && npx prisma migrate dev && npm run prisma:seed

# 2. Start backend (keep this terminal open)
npm run dev

# 3. Open new terminal - Frontend setup
cd ../frontend && npm install

# 4. Start frontend
npm run dev

# 5. Open browser
# Visit: http://localhost:3000
```

## 🎓 Learning Path

### Day 1: Setup & Exploration
1. Follow [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. Login with default credentials
3. Explore the application
4. Review [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

### Day 2: Understanding the Code
1. Read [README.md](README.md)
2. Review database schema in `backend/prisma/schema.prisma`
3. Explore API endpoints in [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
4. Study authentication flow in `backend/src/controllers/auth.controller.js`

### Day 3: Making Changes
1. Create a new event via admin dashboard
2. Register for the event as a volunteer
3. Upload photos to gallery
4. Review code changes needed for new features

### Day 4: Contributing
1. Read [CONTRIBUTING.md](CONTRIBUTING.md)
2. Pick an issue or feature to work on
3. Create a branch and make changes
4. Submit a pull request

## 🔑 Default Login Credentials

After running the seed script:

**Admin Account:**
- Email: `admin@ratelibadan.org`
- Password: `admin123`
- Role: Full system access

**State Coordinator:**
- Email: `coordinator@ratelibadan.org`
- Password: `admin123`
- Role: Manage all zones

**Volunteer:**
- Email: `aisha.o@example.com`
- Password: `admin123`
- Role: Basic volunteer access

## 📦 What's Included

### Backend (`/backend`)
```
✅ Express.js server
✅ Prisma ORM with PostgreSQL
✅ JWT authentication
✅ Role-based access control
✅ RESTful API with 7 resource endpoints
✅ File upload middleware
✅ Security middleware (Helmet, CORS, Rate Limiting)
✅ Database migrations and seeding
```

### Frontend (`/frontend`)
```
✅ Next.js 14 with App Router
✅ TypeScript configuration
✅ Tailwind CSS styling
✅ Authentication context
✅ API client with interceptors
✅ Responsive layout components
✅ Homepage with live stats
✅ Event listing and detail pages
✅ User dashboard
✅ Admin dashboard
✅ Photo gallery
✅ Login/Register forms
```

### Documentation
```
✅ README.md - Main documentation
✅ SETUP_GUIDE.md - Quick setup
✅ DEPLOYMENT.md - Production deployment
✅ API_DOCUMENTATION.md - API reference
✅ PROJECT_STRUCTURE.md - Code organization
✅ CONTRIBUTING.md - Contribution guide
✅ GETTING_STARTED.md - This file
```

## 🎨 Key Features Walkthrough

### 1. User Registration
- Navigate to: http://localhost:3000/auth/register
- Fill form with your details
- Select your zone
- Create account

### 2. Browse Events
- Navigate to: http://localhost:3000/events
- Filter by zone or status
- Click event to see details

### 3. Register for Event
- Click on an event
- Click "Register for Event"
- View confirmation

### 4. User Dashboard
- Navigate to: http://localhost:3000/dashboard
- View your stats
- See registered events
- Track participation

### 5. Admin Dashboard
- Login as admin
- Navigate to: http://localhost:3000/admin
- View overview statistics
- Create new events
- Manage users and requests

### 6. Photo Gallery
- Navigate to: http://localhost:3000/gallery
- View cleanup photos
- Upload your own photos (when logged in)

## 🔧 Configuration

### Minimum Required (.env)
```env
# Backend
DATABASE_URL=postgresql://user:pass@localhost:5432/ratel_ibadan
JWT_SECRET=your-secret-key-here

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Optional Services (for full features)
```env
# Image uploads (Cloudinary)
CLOUDINARY_CLOUD_NAME=your-name
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret

# Email notifications (SendGrid)
SENDGRID_API_KEY=your-key

# SMS notifications (Termii)
TERMII_API_KEY=your-key
```

## 🐛 Common Issues

### "Port already in use"
```bash
npx kill-port 3000
npx kill-port 3001
```

### "Database connection failed"
- Check PostgreSQL is running
- Verify DATABASE_URL in .env
- Test connection: `psql -U postgres -d ratel_ibadan`

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Prisma Client not initialized"
```bash
cd backend
npx prisma generate
```

## 📞 Getting Help

- **Issues?** Check [SETUP_GUIDE.md](SETUP_GUIDE.md) troubleshooting section
- **Questions?** Open a GitHub issue
- **Contributions?** Read [CONTRIBUTING.md](CONTRIBUTING.md)
- **Deployment?** Follow [DEPLOYMENT.md](DEPLOYMENT.md)

## 🎯 Next Steps

1. ✅ Complete setup following [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. ✅ Explore the application features
3. ✅ Review codebase structure
4. ✅ Make your first contribution
5. ✅ Deploy to production

## 📈 Roadmap

### Phase 1 (Current - MVP)
- ✅ Core authentication
- ✅ Event management
- ✅ User dashboard
- ✅ Admin dashboard
- ✅ Photo gallery
- ✅ Basic analytics

### Phase 2 (Next)
- 🔲 Email/SMS notifications
- 🔲 Advanced gamification
- 🔲 Social sharing
- 🔲 Mobile apps
- 🔲 Donation system

### Phase 3 (Future)
- 🔲 Multi-city support
- 🔲 Corporate partnerships
- 🔲 Impact reports (PDF)
- 🔲 Volunteer leaderboards
- 🔲 Event live tracking

## 💡 Tips

- **Backend logs:** Check terminal for API requests
- **Frontend logs:** Open browser DevTools console
- **Database:** Use Prisma Studio - `npx prisma studio`
- **API testing:** Use Postman or Thunder Client
- **Hot reload:** Both servers support auto-reload on file changes

---

## 🦡 About Ratel Movement

The Ratel Movement is a grassroots civic initiative mobilizing Nigerian youth for community service, environmental sanitation, and patriotic action. We organize monthly cleanups across Nigerian cities.

**Mission:** Building Nigeria through community action  
**Values:** Unity, Action, Patriotism, Self-Reliance  
**Motto:** We don't just talk, we do! 🦡

---

Ready to start? Head to [SETUP_GUIDE.md](SETUP_GUIDE.md) now! 🚀
