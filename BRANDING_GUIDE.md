# 🎨 Branding & Customization Guide - Ratel Movement Ibadan

This guide shows you how to customize the design, branding, and appearance of the application.

---

## 🎨 Current Brand Identity

### Colors
- **Primary Green:** `#2D5016` (Ratel brand color)
- **Secondary Orange:** `#FF6B35` (Accent/CTA color)
- **Gray Scale:** Various shades for text and backgrounds

### Typography
- **Font Family:** Inter (Google Fonts)
- **Headings:** Bold weights (600-800)
- **Body Text:** Regular (400)

### Logo
- **Current:** Text-based "🦡 Ratel" with emoji
- **Placement:** Navbar, Footer

---

## 📝 Quick Customizations

### 1. Change Brand Colors

**File:** `frontend/tailwind.config.js`

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2D5016',  // Change main green
          50: '#E8F5E0',
          100: '#D1EBC1',
          200: '#A3D783',
          300: '#75C345',
          400: '#47AF07',
          500: '#2D5016',      // Main color
          600: '#244012',
          700: '#1B300E',
          800: '#122009',
          900: '#091005',
        },
        secondary: {
          DEFAULT: '#FF6B35',  // Change orange accent
          50: '#FFEDE7',
          100: '#FFDBD0',
          200: '#FFB7A1',
          300: '#FF9372',
          400: '#FF6F43',
          500: '#FF6B35',      // Main color
          600: '#E05020',
          700: '#B03E18',
          800: '#802C10',
          900: '#501A08',
        },
      },
    },
  },
}
```

**Color Generator Tools:**
- https://uicolors.app/create
- https://tailwindshades.com/

### 2. Update Application Name

**Multiple Files to Update:**

**A. Navbar** - `frontend/src/components/layout/Navbar.tsx`
```tsx
<Link href="/" className="flex items-center">
  <span className="text-2xl font-bold text-primary">🦡 Your Name</span>
  <span className="ml-2 text-xl font-semibold text-gray-700">Your City</span>
</Link>
```

**B. Footer** - `frontend/src/components/layout/Footer.tsx`
```tsx
<h3 className="text-xl font-bold mb-4">🦡 Your Movement Name</h3>
<p className="text-gray-300">
  Your custom tagline here
</p>
```

**C. Homepage Hero** - `frontend/src/components/home/Hero.tsx`
```tsx
<h1 className="text-4xl md:text-6xl font-bold mb-6">
  Your Custom Headline
</h1>
<p className="text-xl md:text-2xl mb-8">
  Your custom description
</p>
```

**D. Metadata** - `frontend/src/app/layout.tsx`
```tsx
export const metadata: Metadata = {
  title: 'Your Movement Name',
  description: 'Your custom description',
}
```

### 3. Add Your Logo

**Option A: Replace Emoji with Image**

**File:** `frontend/src/components/layout/Navbar.tsx`

```tsx
import Image from 'next/image'

<Link href="/" className="flex items-center">
  <Image 
    src="/logo.png" 
    alt="Logo" 
    width={40} 
    height={40}
    className="mr-2"
  />
  <span className="text-xl font-semibold">Your Name</span>
</Link>
```

**Add logo file:**
- Place logo at: `frontend/public/logo.png`
- Recommended size: 40x40px or 80x80px (for retina)

**Option B: SVG Logo**

```tsx
<Link href="/" className="flex items-center">
  <svg width="40" height="40" viewBox="0 0 40 40" className="mr-2">
    {/* Your SVG path here */}
  </svg>
  <span className="text-xl font-semibold">Your Name</span>
</Link>
```

### 4. Change Font Family

**File:** `frontend/src/app/layout.tsx`

**Current:**
```tsx
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })
```

**Change to another Google Font:**
```tsx
import { Poppins } from 'next/font/google'
const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '600', '700', '800']
})

// In the body tag:
<body className={poppins.className}>
```

**Popular Font Options:**
- `Poppins` - Modern, friendly
- `Montserrat` - Clean, professional
- `Roboto` - Classic, readable
- `Open Sans` - Neutral, versatile
- `Nunito` - Rounded, friendly

### 5. Update Contact Information

**File:** `frontend/src/components/layout/Footer.tsx`

```tsx
<div>
  <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
  <ul className="space-y-2">
    <li className="flex items-center space-x-2">
      <Mail className="w-4 h-4" />
      <span>your-email@domain.com</span>  {/* Change email */}
    </li>
    <li className="flex items-center space-x-2">
      <Phone className="w-4 h-4" />
      <span>+234 XXX XXX XXXX</span>  {/* Change phone */}
    </li>
  </ul>
  <div className="flex space-x-4 mt-4">
    <a href="https://facebook.com/yourpage">  {/* Add your links */}
      <Facebook className="w-6 h-6" />
    </a>
    <a href="https://twitter.com/yourhandle">
      <Twitter className="w-6 h-6" />
    </a>
    <a href="https://instagram.com/yourhandle">
      <Instagram className="w-6 h-6" />
    </a>
  </div>
</div>
```

### 6. Customize Homepage Hero

**File:** `frontend/src/components/home/Hero.tsx`

**Change Background:**
```tsx
// Current gradient
<section className="relative bg-gradient-to-br from-primary to-primary-700">

// Option 1: Solid color
<section className="relative bg-primary">

// Option 2: Different gradient
<section className="relative bg-gradient-to-r from-primary via-primary-600 to-secondary">

// Option 3: Background image
<section className="relative bg-cover bg-center" 
  style={{ backgroundImage: 'url(/hero-bg.jpg)' }}>
  <div className="absolute inset-0 bg-black/50"></div> {/* Overlay */}
  <div className="relative"> {/* Content wrapper */}
    {/* Your content */}
  </div>
</section>
```

**Add Background Image:**
1. Place image at: `frontend/public/hero-bg.jpg`
2. Use the background image code above

### 7. Customize Button Styles

**File:** `frontend/src/app/globals.css`

**Current buttons:**
```css
.btn-primary {
  @apply bg-primary hover:bg-primary-600 text-white font-semibold py-2 px-4 rounded-lg;
}

.btn-secondary {
  @apply bg-secondary hover:bg-secondary-600 text-white font-semibold py-2 px-4 rounded-lg;
}
```

**Customization options:**

**Rounded corners:**
```css
/* More rounded */
rounded-xl  /* or */ rounded-full

/* Less rounded */
rounded-md  /* or */ rounded-sm
```

**Button sizes:**
```css
/* Larger */
py-3 px-6 text-lg

/* Smaller */
py-1 px-3 text-sm
```

**Button effects:**
```css
/* Add shadow */
shadow-lg hover:shadow-xl

/* Add ring on focus */
focus:ring-4 focus:ring-primary/20

/* Add transform */
transform hover:scale-105 transition-all duration-200
```

### 8. Add Favicon

**Create favicon files:**
1. Use: https://realfavicongenerator.net/
2. Upload your logo
3. Download generated files

**Add to:** `frontend/public/`
- `favicon.ico`
- `apple-touch-icon.png`
- `favicon-32x32.png`
- `favicon-16x16.png`

**Update:** `frontend/src/app/layout.tsx`
```tsx
export const metadata: Metadata = {
  title: 'Your Movement',
  description: 'Your description',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  }
}
```

---

## 🎨 Advanced Customizations

### 9. Custom Home Page Sections

**File:** `frontend/src/app/page.tsx`

**Current structure:**
```tsx
<Hero />
<Stats />
<UpcomingEvents />
<Gallery />
<CTA />
```

**Rearrange or remove:**
```tsx
<Hero />
<UpcomingEvents />  {/* Moved up */}
<Stats />
<Gallery />
{/* CTA removed */}
<Newsletter />  {/* New custom section */}
```

### 10. Create Custom Components

**Example: Newsletter Signup**

**Create:** `frontend/src/components/home/Newsletter.tsx`

```tsx
'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Add newsletter logic
    alert('Subscribed: ' + email)
  }

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-600 mb-8">
          Get updates on upcoming cleanups and community events
        </p>
        <form onSubmit={handleSubmit} className="flex gap-4 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="input-field flex-1"
            required
          />
          <button type="submit" className="btn-primary">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}
```

**Add to homepage:**
```tsx
import Newsletter from '@/components/home/Newsletter'

// In page.tsx
<Newsletter />
```

### 11. Customize Card Styles

**File:** `frontend/src/app/globals.css`

```css
.card {
  /* Current */
  @apply bg-white rounded-lg shadow-md p-6;
  
  /* More elevation */
  @apply bg-white rounded-lg shadow-xl p-6;
  
  /* Border style */
  @apply bg-white rounded-lg border-2 border-gray-200 p-6;
  
  /* Gradient card */
  @apply bg-gradient-to-br from-white to-gray-50 rounded-lg shadow-md p-6;
}
```

### 12. Add Page Transitions

**Install Framer Motion:**
```bash
cd frontend
npm install framer-motion
```

**Create:** `frontend/src/components/PageTransition.tsx`

```tsx
'use client'

import { motion } from 'framer-motion'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}
```

**Use in pages:**
```tsx
import PageTransition from '@/components/PageTransition'

export default function MyPage() {
  return (
    <PageTransition>
      {/* Your page content */}
    </PageTransition>
  )
}
```

### 13. Customize Event Cards

**File:** `frontend/src/app/events/page.tsx`

Find the event card section and customize:

```tsx
<div className="card hover:shadow-xl transition-shadow">
  {/* Add gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-lg"></div>
  
  {/* Make badges more prominent */}
  <span className="badge badge-green text-base font-bold">
    {event.zone?.name}
  </span>
  
  {/* Add icon to title */}
  <h3 className="text-xl font-bold mb-3 flex items-center">
    <Calendar className="w-5 h-5 mr-2 text-primary" />
    {event.title}
  </h3>
  
  {/* Add hover effects to button */}
  <Link 
    href={`/events/${event.id}`}
    className="btn-primary w-full block text-center transform hover:scale-105 transition-transform"
  >
    View Details
  </Link>
</div>
```

### 14. Add Custom Animations

**File:** `frontend/src/app/globals.css`

```css
/* Fade in animation */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-in;
}

/* Slide up animation */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slideUp 0.6s ease-out;
}

/* Pulse animation for stats */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.animate-pulse-once {
  animation: pulse 0.5s ease-in-out;
}
```

**Use in components:**
```tsx
<div className="animate-slide-up">
  {/* Content */}
</div>
```

---

## 🎯 Branding Checklist

Use this checklist to ensure consistent branding:

```
Visual Identity:
[ ] Colors updated in tailwind.config.js
[ ] Logo added/updated
[ ] Favicon created and added
[ ] Font family chosen and applied
[ ] Button styles consistent

Content:
[ ] Application name updated everywhere
[ ] Taglines/descriptions updated
[ ] Contact information updated
[ ] Social media links added
[ ] About page content written

User Experience:
[ ] Navigation clear and intuitive
[ ] Call-to-action buttons prominent
[ ] Forms user-friendly
[ ] Mobile experience optimized
[ ] Loading states implemented

Marketing:
[ ] Meta tags for SEO
[ ] Open Graph images for social sharing
[ ] Consistent messaging across pages
[ ] Clear value propositions
```

---

## 📱 Platform-Specific Branding

### WhatsApp Sharing
**File:** `frontend/src/app/layout.tsx`

```tsx
export const metadata: Metadata = {
  openGraph: {
    title: 'Your Movement Name',
    description: 'Your description',
    images: ['/og-image.jpg'],
  },
}
```

Create `frontend/public/og-image.jpg` (1200x630px)

### iOS/Android Icons
Add to `frontend/public/`:
- `apple-touch-icon.png` (180x180px)
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`

---

## 🎨 Color Psychology Guide

Choose colors based on your message:

- **Green** (current): Environment, growth, community
- **Blue**: Trust, stability, professionalism
- **Orange** (current): Energy, enthusiasm, action
- **Red**: Urgency, passion, power
- **Purple**: Creativity, wisdom, purpose
- **Yellow**: Optimism, happiness, attention

---

## 📝 Next Steps

1. ✅ Choose your brand colors
2. ✅ Create/add your logo
3. ✅ Update all text content
4. ✅ Customize buttons and cards
5. ✅ Add custom sections if needed
6. ✅ Test on mobile devices
7. ✅ Get feedback from team
8. ✅ Iterate and refine

---

**Need design help?** Consider using:
- Figma for mockups
- Canva for graphics
- Coolors.co for color palettes
- Google Fonts for typography

Happy customizing! 🎨
