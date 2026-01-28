# 🚀 Deployment Guide - Ratel Movement Ibadan

## Overview

This guide covers deploying the Ratel Movement Ibadan application to production.

## Recommended Stack

- **Frontend:** Vercel
- **Backend:** Render or Railway
- **Database:** Supabase or Render PostgreSQL
- **File Storage:** Cloudinary
- **Email:** SendGrid
- **SMS:** Termii

## Database Setup (Supabase)

1. **Create Supabase Project:**
   - Go to https://supabase.com
   - Create new project
   - Choose region closest to Nigeria (Europe recommended)

2. **Get Database URL:**
   - Go to Project Settings → Database
   - Copy the connection string (Connection pooling mode)
   - Format: `postgresql://postgres:[password]@[host]:5432/postgres`

3. **Run Migrations:**
   ```bash
   # Set DATABASE_URL in .env
   npx prisma migrate deploy
   npx prisma db seed
   ```

## Backend Deployment (Render)

1. **Create Web Service:**
   - Go to https://render.com
   - Click "New +" → "Web Service"
   - Connect GitHub repository

2. **Configure Service:**
   - Name: `ratel-ibadan-api`
   - Root Directory: `backend`
   - Build Command: `npm install && npx prisma generate`
   - Start Command: `npm start`

3. **Environment Variables:**
   ```
   DATABASE_URL=[your-supabase-url]
   JWT_SECRET=[generate-secure-key]
   CLOUDINARY_CLOUD_NAME=[your-value]
   CLOUDINARY_API_KEY=[your-value]
   CLOUDINARY_API_SECRET=[your-value]
   SENDGRID_API_KEY=[your-value]
   TERMII_API_KEY=[your-value]
   FRONTEND_URL=https://your-frontend.vercel.app
   NODE_ENV=production
   ```

4. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note the API URL (e.g., https://ratel-ibadan-api.onrender.com)

## Frontend Deployment (Vercel)

1. **Import Project:**
   - Go to https://vercel.com
   - Click "Add New..." → "Project"
   - Import GitHub repository

2. **Configure Project:**
   - Framework Preset: Next.js
   - Root Directory: `frontend`
   - Build Command: (default)
   - Output Directory: (default)

3. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://ratel-ibadan-api.onrender.com
   NEXT_PUBLIC_GOOGLE_MAPS_KEY=[your-value]
   ```

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Access at: https://your-project.vercel.app

## Post-Deployment Checklist

- [ ] Test user registration
- [ ] Test login functionality
- [ ] Create test event
- [ ] Register for event
- [ ] Upload test photo
- [ ] Check analytics dashboard
- [ ] Test email notifications (if configured)
- [ ] Test SMS notifications (if configured)
- [ ] Verify all API endpoints
- [ ] Check mobile responsiveness
- [ ] Test on slow connections

## Monitoring

- **Backend:** Use Render dashboard for logs
- **Frontend:** Use Vercel dashboard for analytics
- **Database:** Use Supabase dashboard for queries
- **Errors:** Consider adding Sentry for error tracking

## Scaling Considerations

- Upgrade Render plan for better performance
- Enable Cloudinary auto-optimization
- Add Redis for caching (future)
- Consider CDN for static assets
- Database connection pooling (Supabase handles this)

## Maintenance

- Regular database backups (Supabase auto-backups)
- Monitor API usage and costs
- Update dependencies monthly
- Review security updates
- Check error logs weekly
