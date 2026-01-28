# 🦡 Ratel Movement Ibadan Web Application

A comprehensive web platform for organizing volunteers and managing monthly community cleanups across Ibadan, Nigeria.

## 📋 Project Overview

The Ratel Movement Ibadan web application helps coordinate 1000+ volunteers for environmental sanitation, community service, and civic action across Ibadan. The platform includes event management, volunteer registration, community requests, photo galleries, and impact analytics.

## 🚀 Features

### Core Features (MVP)
- ✅ User authentication and registration (email/phone verification)
- ✅ Event calendar and registration system
- ✅ Admin dashboard for event management
- ✅ Photo gallery with upload capabilities
- ✅ Homepage with live statistics
- ✅ User dashboard with participation stats
- ✅ Community cleanup request system
- ✅ Role-based access control (5 user roles)

### User Roles
1. **Guest/Visitor** - View events, gallery, submit requests
2. **Volunteer** - Register for events, upload photos, track participation
3. **Zone Coordinator** - Manage zone events, approve requests, mark attendance
4. **State Coordinator** - Manage all zones, create citywide events, full access
5. **Admin** - System administration and configuration

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 14 (React 18)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **State Management:** React Context API
- **HTTP Client:** Axios
- **Forms:** React Hook Form + Yup
- **Icons:** Lucide React
- **Charts:** Recharts
- **Date Handling:** date-fns

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL 15+
- **ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **File Upload:** Multer
- **Security:** Helmet, CORS, Rate Limiting

### Cloud Services
- **File Storage:** Cloudinary
- **Email:** SendGrid
- **SMS:** Termii (Nigeria)
- **Maps:** Google Maps API

## 📁 Project Structure

```
ratel-movement-ibadan/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   │   └── cloudinary.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── event.controller.js
│   │   │   ├── user.controller.js
│   │   │   ├── request.controller.js
│   │   │   ├── gallery.controller.js
│   │   │   ├── analytics.controller.js
│   │   │   └── zone.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── upload.middleware.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── event.routes.js
│   │   │   ├── user.routes.js
│   │   │   ├── request.routes.js
│   │   │   ├── gallery.routes.js
│   │   │   ├── analytics.routes.js
│   │   │   └── zone.routes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin/
│   │   │   │   ├── page.tsx
│   │   │   │   └── events/create/page.tsx
│   │   │   ├── auth/
│   │   │   │   ├── login/page.tsx
│   │   │   │   └── register/page.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── events/
│   │   │   │   ├── [id]/page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── gallery/
│   │   │   │   └── page.tsx
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── home/
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Stats.tsx
│   │   │   │   ├── UpcomingEvents.tsx
│   │   │   │   ├── Gallery.tsx
│   │   │   │   └── CTA.tsx
│   │   │   └── layout/
│   │   │       ├── Navbar.tsx
│   │   │       └── Footer.tsx
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx
│   │   └── lib/
│   │       └── api.ts
│   ├── .env.local.example
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── package.json
│
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- PostgreSQL 15+ installed and running
- Git installed
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
```bash
cp .env.example .env
```

Edit `.env` file with your credentials:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/ratel_ibadan"
JWT_SECRET="your-super-secret-jwt-key"
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
SENDGRID_API_KEY="your-sendgrid-api-key"
TERMII_API_KEY="your-termii-api-key"
FRONTEND_URL="http://localhost:3000"
```

4. **Set up database:**
```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed database with sample data
npm run prisma:seed
```

5. **Start development server:**
```bash
npm run dev
```

Backend will run on `http://localhost:3001`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
```bash
cp .env.local.example .env.local
```

Edit `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your-google-maps-api-key
```

4. **Start development server:**
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 👤 Default Login Credentials

After seeding the database, use these credentials:

**Admin:**
- Email: `admin@ratelibadan.org`
- Password: `admin123`

**State Coordinator:**
- Email: `coordinator@ratelibadan.org`
- Password: `admin123`

**Volunteer:**
- Email: `aisha.o@example.com`
- Password: `admin123`

## 📊 Database Schema

### Core Tables
- **users** - User accounts and authentication
- **user_profiles** - Extended user information and stats
- **zones** - Geographic areas in Ibadan
- **events** - Cleanup events
- **event_registrations** - Event sign-ups
- **attendances** - Event attendance tracking
- **event_reports** - Post-event impact reports
- **community_requests** - Public cleanup requests
- **gallery** - Event photos
- **notifications** - User notifications

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Events
- `GET /api/events` - List events
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (coordinator+)
- `POST /api/events/:id/register` - Register for event
- `DELETE /api/events/:id/register` - Cancel registration

### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update profile
- `GET /api/users/me/events` - Get my events
- `GET /api/users/me/stats` - Get my statistics

### Community Requests
- `POST /api/requests` - Submit request (public)
- `GET /api/requests` - List requests
- `POST /api/requests/:id/approve` - Approve request (coordinator+)

### Gallery
- `GET /api/gallery` - List photos
- `POST /api/gallery` - Upload photo

### Analytics
- `GET /api/analytics/overview` - Global statistics
- `GET /api/analytics/zones` - Zone statistics

## 🎨 Design System

### Colors
- **Primary Green:** `#2D5016` (Brand color)
- **Secondary Orange:** `#FF6B35` (Accent color)
- **Gray Scale:** 50-900 variants

### Typography
- **Font:** Inter (Google Fonts)
- **Headings:** Bold, various sizes
- **Body:** Regular, 16px base

## 🚀 Deployment

### Backend Deployment (Render/Railway)
1. Create new web service
2. Connect GitHub repository
3. Set environment variables
4. Deploy from `backend` directory
5. Run migrations on first deploy

### Frontend Deployment (Vercel)
1. Import GitHub repository
2. Set root directory to `frontend`
3. Configure environment variables
4. Deploy

### Database Hosting (Supabase/Render)
1. Create PostgreSQL database
2. Copy connection string to `DATABASE_URL`
3. Run migrations

## 📝 Development Commands

### Backend
```bash
npm run dev          # Start dev server
npm start            # Start production server
npm run prisma:migrate   # Run database migrations
npm run prisma:seed      # Seed database
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt (10 rounds)
- Role-based access control (RBAC)
- Rate limiting (100 req/15min)
- CORS configuration
- Input validation (server-side)
- SQL injection prevention (Prisma ORM)
- XSS protection
- HTTPS enforcement in production

## 🌍 Nigerian Context

### Phone Number Format
- Accepts: `+234-803-XXX-XXXX` or `0803-XXX-XXXX`
- Networks: MTN, Airtel, Glo, 9mobile

### Ibadan Zones
Bodija, Challenge, Mokola, Sango, Iwo Road, Ring Road, Agodi, Oke-Ado, Dugbe, UI, Jericho, New Bodija, Oluyole, Apata, Moniya

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support and questions:
- Email: info@ratelibadan.org
- Website: [Coming Soon]

## 🙏 Acknowledgments

- VeryDarkMan (VDM) - Founder of Ratel Movement
- All Ratel Movement volunteers
- The community of Ibadan

---

Built with ❤️ for Ibadan by the Ratel Movement

**Building Ibadan Together! 🦡**
