# 🎨 Customization Examples

Real-world examples of customizing the Ratel Movement Ibadan app for different organizations.

---

## Example 1: Different City (Port Harcourt)

### Changes Needed:

**1. Update Name**
`frontend/src/components/layout/Navbar.tsx`:
```tsx
<span className="text-2xl font-bold text-primary">🦡 Ratel</span>
<span className="ml-2 text-xl font-semibold text-gray-700">Port Harcourt</span>
```

**2. Update Database Seeds**
`backend/prisma/seed.js`:
```javascript
const zones = [
  { name: 'GRA', description: 'Government Reserved Area' },
  { name: 'Trans Amadi', description: 'Trans Amadi Industrial Area' },
  { name: 'Rumola', description: 'Rumola area' },
  { name: 'Eleme', description: 'Eleme area' },
  { name: 'Diobu', description: 'Diobu area' },
  // ... add your zones
];
```

**3. Update Contact**
`frontend/src/components/layout/Footer.tsx`:
```tsx
<span>info@ratelportharcourt.org</span>
<span>+234 802 XXX XXXX</span>
```

---

## Example 2: Different Organization (Clean Lagos Initiative)

### Changes Needed:

**1. Rebrand Name**
```tsx
// Navbar
<span className="text-2xl font-bold text-primary">🌊 Clean Lagos</span>

// Hero
<h1>Building a Cleaner Lagos</h1>
<p>Join the movement for a sustainable Lagos environment</p>
```

**2. Change Colors to Blue Theme**
`frontend/tailwind.config.js`:
```javascript
primary: {
  DEFAULT: '#1E3A8A',  // Deep blue
  // ... generate shades at uicolors.app
},
secondary: {
  DEFAULT: '#0EA5E9',  // Light blue
  // ...
}
```

**3. Different Icons**
Replace 🦡 with 🌊 or 🌱 throughout the app

---

## Example 3: School/University Chapter

### Use Case: University of Ibadan Ratel Chapter

**1. Update Branding**
```tsx
// Navbar
<span className="text-2xl font-bold text-primary">🦡 Ratel UI</span>
<span className="ml-2 text-sm">University of Ibadan Chapter</span>

// Hero
<h1>UI Students Building Ibadan</h1>
<p>Join fellow students in monthly community service</p>
```

**2. Student-Specific Zones**
```javascript
const zones = [
  { name: 'Zik Hall', description: 'Zik Hall area' },
  { name: 'Tedder Hall', description: 'Tedder Hall area' },
  { name: 'Queen Elizabeth', description: 'Queen Elizabeth Hall' },
  { name: 'Mellanby Hall', description: 'Mellanby Hall area' },
  { name: 'UI Main Campus', description: 'Main campus areas' },
];
```

**3. Student Benefits Section**
`frontend/src/components/home/Benefits.tsx`:
```tsx
export default function Benefits() {
  return (
    <section className="py-16">
      <h2>Why Join?</h2>
      <ul>
        <li>✅ Earn community service hours</li>
        <li>✅ Network with peers</li>
        <li>✅ Build leadership skills</li>
        <li>✅ Make real impact</li>
      </ul>
    </section>
  )
}
```

---

## Example 4: Corporate Social Responsibility Program

### Use Case: Company CSR Initiative

**1. Professional Theme**
`frontend/tailwind.config.js`:
```javascript
primary: {
  DEFAULT: '#1F2937',  // Professional dark gray
},
secondary: {
  DEFAULT: '#3B82F6',  // Professional blue
}
```

**2. Corporate Branding**
```tsx
// Add company logo
<Image src="/company-logo.png" alt="Company" width={120} height={40} />
<span className="ml-3 text-xl">Community Impact Program</span>
```

**3. Employee Features**
Add department field to user registration:
```tsx
// In registration form
<select name="department">
  <option>Engineering</option>
  <option>Marketing</option>
  <option>Operations</option>
  <option>HR</option>
</select>
```

**4. Corporate Dashboard**
Show company-wide metrics:
```tsx
<div className="stats-card">
  <h3>Company Impact</h3>
  <p>Total Employees: {stats.totalEmployees}</p>
  <p>Participation Rate: {stats.participationRate}%</p>
  <p>Hours Volunteered: {stats.totalHours}</p>
</div>
```

---

## Example 5: Multi-City Federation

### Use Case: Expanding to Multiple Cities

**1. Add City Selection**
Update database schema:
```prisma
model City {
  id        Int      @id @default(autoincrement())
  name      String   @unique
  zones     Zone[]
}

model Zone {
  id        Int      @id
  name      String
  cityId    Int
  city      City     @relation(fields: [cityId], references: [id])
}
```

**2. City Switcher**
`frontend/src/components/CitySwitcher.tsx`:
```tsx
export default function CitySwitcher() {
  const [city, setCity] = useState('Ibadan')
  
  return (
    <select value={city} onChange={(e) => setCity(e.target.value)}>
      <option>Ibadan</option>
      <option>Lagos</option>
      <option>Abuja</option>
      <option>Port Harcourt</option>
    </select>
  )
}
```

---

## Example 6: Different Language (Yoruba)

### Add Multilingual Support

**1. Create Translation Files**
`frontend/src/lib/translations.ts`:
```typescript
export const translations = {
  en: {
    welcome: "Welcome",
    join: "Join Now",
    events: "Events",
  },
  yo: {
    welcome: "Ẹ káàbọ̀",
    join: "Darapọ̀ mọ́ wa",
    events: "Àwọn Ìṣẹ̀lẹ̀",
  }
}
```

**2. Language Switcher**
```tsx
<select onChange={(e) => setLanguage(e.target.value)}>
  <option value="en">English</option>
  <option value="yo">Yoruba</option>
</select>
```

---

## Example 7: Add Partner Logos

**1. Create Partners Section**
`frontend/src/components/home/Partners.tsx`:
```tsx
export default function Partners() {
  const partners = [
    { name: "Partner 1", logo: "/partners/partner1.png" },
    { name: "Partner 2", logo: "/partners/partner2.png" },
    { name: "Partner 3", logo: "/partners/partner3.png" },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Partners
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="grayscale hover:grayscale-0 transition">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={60}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

## Example 8: Add Donation Feature

**1. Add Donation Page**
`frontend/src/app/donate/page.tsx`:
```tsx
export default function DonatePage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Support Our Cause</h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <h3 className="text-2xl font-bold mb-4">₦5,000</h3>
            <p className="text-gray-600 mb-4">Basic Supporter</p>
            <button className="btn-primary w-full">Donate</button>
          </div>
          
          <div className="card text-center border-4 border-secondary">
            <h3 className="text-2xl font-bold mb-4">₦10,000</h3>
            <p className="text-gray-600 mb-4">Active Supporter</p>
            <button className="btn-secondary w-full">Donate</button>
          </div>
          
          <div className="card text-center">
            <h3 className="text-2xl font-bold mb-4">Custom</h3>
            <p className="text-gray-600 mb-4">Choose Amount</p>
            <button className="btn-outline w-full">Donate</button>
          </div>
        </div>
        
        {/* Add Paystack or Flutterwave integration */}
      </div>
    </div>
  )
}
```

**2. Add to Navigation**
```tsx
<Link href="/donate" className="text-gray-700 hover:text-primary">
  Donate
</Link>
```

---

## Example 9: Custom Event Categories

**1. Add Event Types**
`backend/prisma/schema.prisma`:
```prisma
enum EventCategory {
  CLEANUP
  TREE_PLANTING
  SCHOOL_RENOVATION
  DRAINAGE_CLEARING
  AWARENESS_CAMPAIGN
  BEACH_CLEANUP
  RECYCLING_DRIVE
}
```

**2. Category Filters**
```tsx
<select name="category">
  <option value="CLEANUP">Community Cleanup</option>
  <option value="TREE_PLANTING">Tree Planting</option>
  <option value="SCHOOL_RENOVATION">School Renovation</option>
  <option value="DRAINAGE_CLEARING">Drainage Clearing</option>
  <option value="BEACH_CLEANUP">Beach Cleanup</option>
</select>
```

**3. Category Icons**
```tsx
const categoryIcons = {
  CLEANUP: Trash2,
  TREE_PLANTING: TreePine,
  SCHOOL_RENOVATION: School,
  DRAINAGE_CLEARING: Droplets,
  BEACH_CLEANUP: Waves,
}
```

---

## Example 10: Gamification Enhancements

**1. Add Leaderboard**
`frontend/src/app/leaderboard/page.tsx`:
```tsx
export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState([])
  
  return (
    <div className="min-h-screen py-12">
      <h1 className="text-4xl font-bold mb-8">Top Volunteers</h1>
      
      <div className="space-y-4">
        {leaders.map((user, index) => (
          <div key={user.id} className="card flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-gray-400">
                #{index + 1}
              </span>
              <div>
                <h3 className="font-bold">{user.name}</h3>
                <p className="text-gray-600">{user.zone}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">
                {user.totalEvents} events
              </p>
              <p className="text-gray-600">{user.totalHours} hours</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

---

## 🎯 Quick Customization Checklist

```
Branding:
[ ] Change colors (tailwind.config.js)
[ ] Update app name (Navbar, Hero, Footer)
[ ] Add logo (public/logo.png)
[ ] Add favicon (public/favicon.ico)
[ ] Update contact info (Footer)

Content:
[ ] Update homepage headlines (Hero.tsx)
[ ] Update about text
[ ] Change zones for your city (seed.js)
[ ] Update event categories
[ ] Customize email templates

Features:
[ ] Add custom sections
[ ] Add donation feature
[ ] Add partners section
[ ] Add leaderboard
[ ] Add custom user fields

Deployment:
[ ] Configure environment variables
[ ] Set up cloud services
[ ] Test thoroughly
[ ] Deploy to production
```

---

**Need more examples?** Check:
- `BRANDING_GUIDE.md` for design
- `API_DOCUMENTATION.md` for backend
- `README.md` for architecture
