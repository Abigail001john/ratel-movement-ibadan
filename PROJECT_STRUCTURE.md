# 📂 Project Structure - Ratel Movement Ibadan

## Complete Directory Tree

```
ratel-movement-ibadan/
│
├── backend/                          # Backend API (Node.js + Express)
│   ├── prisma/
│   │   ├── schema.prisma            # Database schema definition
│   │   └── seed.js                  # Database seeding script
│   │
│   ├── src/
│   │   ├── config/
│   │   │   └── cloudinary.js        # Cloudinary configuration
│   │   │
│   │   ├── controllers/             # Business logic
│   │   │   ├── auth.controller.js   # Authentication (login, register)
│   │   │   ├── event.controller.js  # Event management
│   │   │   ├── user.controller.js   # User management
│   │   │   ├── request.controller.js # Community requests
│   │   │   ├── gallery.controller.js # Photo gallery
│   │   │   ├── analytics.controller.js # Statistics
│   │   │   └── zone.controller.js   # Zone management
│   │   │
│   │   ├── middleware/              # Express middleware
│   │   │   ├── auth.middleware.js   # JWT authentication
│   │   │   └── upload.middleware.js # File upload handling
│   │   │
│   │   ├── routes/                  # API route definitions
│   │   │   ├── auth.routes.js       # /api/auth/*
│   │   │   ├── event.routes.js      # /api/events/*
│   │   │   ├── user.routes.js       # /api/users/*
│   │   │   ├── request.routes.js    # /api/requests/*
│   │   │   ├── gallery.routes.js    # /api/gallery/*
│   │   │   ├── analytics.routes.js  # /api/analytics/*
│   │   │   └── zone.routes.js       # /api/zones/*
│   │   │
│   │   └── server.js                # Express server setup
│   │
│   ├── uploads/                     # Temporary file uploads
│   │   └── .gitkeep
│   │
│   ├── .env.example                 # Environment variables template
│   ├── .gitignore                   # Git ignore rules
│   └── package.json                 # Backend dependencies
│
├── frontend/                        # Frontend (Next.js 14 + React)
│   ├── src/
│   │   ├── app/                     # Next.js App Router
│   │   │   │
│   │   │   ├── admin/               # Admin section
│   │   │   │   ├── events/
│   │   │   │   │   └── create/
│   │   │   │   │       └── page.tsx # Create event page
│   │   │   │   └── page.tsx         # Admin dashboard
│   │   │   │
│   │   │   ├── auth/                # Authentication pages
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx     # Login page
│   │   │   │   └── register/
│   │   │   │       └── page.tsx     # Registration page
│   │   │   │
│   │   │   ├── dashboard/           # User dashboard
│   │   │   │   └── page.tsx         # Dashboard page
│   │   │   │
│   │   │   ├── events/              # Events section
│   │   │   │   ├── [id]/
│   │   │   │   │   └── page.tsx     # Event detail page
│   │   │   │   └── page.tsx         # Events listing
│   │   │   │
│   │   │   ├── gallery/             # Photo gallery
│   │   │   │   └── page.tsx         # Gallery page
│   │   │   │
│   │   │   ├── globals.css          # Global styles
│   │   │   ├── layout.tsx           # Root layout
│   │   │   └── page.tsx             # Homepage
│   │   │
│   │   ├── components/              # Reusable components
│   │   │   │
│   │   │   ├── home/                # Homepage components
│   │   │   │   ├── Hero.tsx         # Hero section
│   │   │   │   ├── Stats.tsx        # Statistics section
│   │   │   │   ├── UpcomingEvents.tsx # Events preview
│   │   │   │   ├── Gallery.tsx      # Gallery preview
│   │   │   │   └── CTA.tsx          # Call-to-action
│   │   │   │
│   │   │   └── layout/              # Layout components
│   │   │       ├── Navbar.tsx       # Navigation bar
│   │   │       └── Footer.tsx       # Footer
│   │   │
│   │   ├── contexts/                # React contexts
│   │   │   └── AuthContext.tsx      # Authentication context
│   │   │
│   │   └── lib/                     # Utilities
│   │       └── api.ts               # Axios API client
│   │
│   ├── .env.local.example           # Frontend environment template
│   ├── .gitignore                   # Git ignore rules
│   ├── next.config.js               # Next.js configuration
│   ├── tailwind.config.js           # Tailwind CSS config
│   ├── tsconfig.json                # TypeScript config
│   ├── postcss.config.js            # PostCSS config
│   └── package.json                 # Frontend dependencies
│
├── .gitignore                       # Root git ignore
├── README.md                        # Main documentation
├── SETUP_GUIDE.md                   # Quick setup guide
├── DEPLOYMENT.md                    # Deployment instructions
├── CONTRIBUTING.md                  # Contribution guidelines
└── PROJECT_STRUCTURE.md             # This file

```

## Key Files Explained

### Backend

**`prisma/schema.prisma`**
- Database schema with all tables and relationships
- Defines User, Event, Zone, Gallery, etc.

**`src/server.js`**
- Express application entry point
- Middleware setup (CORS, Helmet, Rate Limiting)
- Route registration

**`src/controllers/*`**
- Business logic for each feature
- Database operations using Prisma
- Request/response handling

**`src/middleware/auth.middleware.js`**
- JWT token verification
- Role-based access control
- User authentication

**`src/routes/*`**
- API endpoint definitions
- Request validation
- Route protection

### Frontend

**`src/app/layout.tsx`**
- Root layout component
- Global providers (AuthContext)
- Navbar and Footer placement

**`src/app/page.tsx`**
- Homepage composition
- Hero, Stats, Events, Gallery sections

**`src/contexts/AuthContext.tsx`**
- Global authentication state
- Login/logout functions
- User data management

**`src/lib/api.ts`**
- Axios instance configuration
- Request/response interceptors
- JWT token handling

**`src/components/*`**
- Reusable UI components
- Organized by feature/section

## Data Flow

### Authentication Flow
```
User Input → Frontend (AuthContext)
           → API Client (api.ts)
           → Backend (auth.routes.js)
           → Controller (auth.controller.js)
           → Database (Prisma)
           → JWT Token Generated
           → Response to Frontend
           → Token Stored (localStorage)
           → User State Updated
```

### Event Registration Flow
```
User Action → Event Detail Page
            → API Call (POST /events/:id/register)
            → Auth Middleware (verify JWT)
            → Event Controller
            → Check availability
            → Create registration
            → Update UI
            → Send confirmation (TODO)
```

## Technology Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend Framework | Next.js 14 |
| Frontend Language | TypeScript |
| UI Library | React 18 |
| Styling | Tailwind CSS |
| State Management | React Context |
| Backend Framework | Express.js |
| Backend Language | JavaScript (Node.js) |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT |
| File Storage | Cloudinary |
| Email | SendGrid |
| SMS | Termii |

## Development Workflow

1. **Start Backend:** `cd backend && npm run dev`
2. **Start Frontend:** `cd frontend && npm run dev`
3. **Make Changes:** Edit files in `src/`
4. **Test:** Use browser and API client
5. **Commit:** Follow commit message conventions
6. **Push:** Create pull request for review

## Adding New Features

### Backend (API Endpoint)
1. Create controller in `src/controllers/`
2. Create route in `src/routes/`
3. Add route to `src/server.js`
4. Update Prisma schema if needed
5. Run migrations

### Frontend (Page/Component)
1. Create page in `src/app/`
2. Create components in `src/components/`
3. Add API calls using `api.ts`
4. Style with Tailwind CSS
5. Test responsiveness

---

For setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)
