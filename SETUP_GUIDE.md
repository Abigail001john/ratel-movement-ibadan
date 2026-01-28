# 🚀 Quick Setup Guide - Ratel Movement Ibadan

## Step-by-Step Setup (15 minutes)

### 1️⃣ Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js 18+ installed (`node --version`)
- ✅ PostgreSQL 15+ installed and running
- ✅ Git installed
- ✅ Code editor (VS Code recommended)

### 2️⃣ Database Setup

**Option A: Local PostgreSQL**
```bash
# Create database
createdb ratel_ibadan

# Or using psql
psql -U postgres
CREATE DATABASE ratel_ibadan;
\q
```

**Option B: Supabase (Cloud)**
1. Go to https://supabase.com
2. Create new project
3. Copy the connection string

### 3️⃣ Backend Setup (5 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your values
# Minimum required:
# - DATABASE_URL
# - JWT_SECRET (any random string)

# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed database with sample data
npm run prisma:seed

# Start backend server
npm run dev
```

Backend should now be running on http://localhost:3001

### 4️⃣ Frontend Setup (5 minutes)

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.local.example .env.local

# Edit .env.local
# Set: NEXT_PUBLIC_API_URL=http://localhost:3001

# Start frontend server
npm run dev
```

Frontend should now be running on http://localhost:3000

### 5️⃣ Test the Application

1. Open browser: http://localhost:3000
2. Click "Join Now" or "Login"
3. Use default credentials:
   - Email: `admin@ratelibadan.org`
   - Password: `admin123`

### 6️⃣ Optional: Configure Cloud Services

**Cloudinary (Image Storage):**
1. Sign up at https://cloudinary.com
2. Get API credentials from dashboard
3. Add to backend `.env`:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

**SendGrid (Email):**
1. Sign up at https://sendgrid.com
2. Create API key
3. Add to backend `.env`:
   ```
   SENDGRID_API_KEY=your_api_key
   SENDGRID_FROM_EMAIL=noreply@yourdomain.com
   ```

**Termii (SMS for Nigeria):**
1. Sign up at https://termii.com
2. Get API key
3. Add to backend `.env`:
   ```
   TERMII_API_KEY=your_api_key
   TERMII_SENDER_ID=YourID
   ```

## Common Issues & Solutions

### Issue: "Port 3000 already in use"
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Issue: "Database connection failed"
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in .env
- Check database exists: `psql -l`

### Issue: "Prisma Client not generated"
```bash
cd backend
npx prisma generate
```

### Issue: "Module not found"
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. ✅ Explore the application
2. ✅ Create a test event from admin dashboard
3. ✅ Register for the event as a volunteer
4. ✅ Upload photos to gallery
5. ✅ Check analytics on homepage
6. ✅ Read API documentation in README.md

## Development Tips

- Backend runs on port 3001 (API)
- Frontend runs on port 3000 (Web UI)
- Use `npm run dev` for hot-reloading
- Check console for errors
- Use browser DevTools Network tab to debug API calls

## Need Help?

- Check README.md for detailed documentation
- Review DEPLOYMENT.md for production setup
- Open an issue on GitHub
- Contact: info@ratelibadan.org

---

Happy coding! 🦡
