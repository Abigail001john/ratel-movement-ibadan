# 📡 API Documentation - Ratel Movement Ibadan

Base URL: `http://localhost:3001/api` (development)

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+2348012345678",
  "password": "password123",
  "zoneId": 1
}
```

**Response (201):**
```json
{
  "message": "Registration successful!",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "VOLUNTEER"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Login
**POST** `/auth/login`

**Body:**
```json
{
  "emailOrPhone": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Get Current User
**GET** `/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "id": 1,
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "VOLUNTEER",
  "zone": { "id": 1, "name": "Bodija" },
  "profile": { "totalEvents": 5, "totalHours": 20 }
}
```

---

## 📅 Event Endpoints

### Get All Events
**GET** `/events`

**Query Parameters:**
- `status` - UPCOMING, COMPLETED, CANCELLED (optional)
- `zoneId` - Filter by zone (optional)
- `limit` - Number of results (default: 20)
- `offset` - Pagination offset (default: 0)

**Response (200):**
```json
{
  "events": [
    {
      "id": 1,
      "title": "December Cleanup - Bodija",
      "eventDate": "2026-01-31T00:00:00Z",
      "startTime": "07:00",
      "zone": { "id": 1, "name": "Bodija" },
      "registeredCount": 45,
      "isUserRegistered": false
    }
  ],
  "total": 10
}
```

### Get Event by ID
**GET** `/events/:id`

**Response (200):**
```json
{
  "id": 1,
  "title": "December Cleanup - Bodija",
  "description": "Monthly cleanup event...",
  "eventDate": "2026-01-31T00:00:00Z",
  "startTime": "07:00",
  "endTime": "12:00",
  "meetingPoint": "Bodija Market Junction",
  "zone": { "id": 1, "name": "Bodija" },
  "registeredCount": 45,
  "isUserRegistered": true
}
```

### Create Event (Coordinator+)
**POST** `/events`

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "title": "January Cleanup - Challenge",
  "description": "Community cleanup event",
  "category": "Community Cleanup",
  "zoneId": 2,
  "eventDate": "2026-02-28",
  "startTime": "07:00",
  "endTime": "12:00",
  "meetingPoint": "Challenge Bus Stop",
  "maxParticipants": 100
}
```

**Response (201):**
```json
{
  "message": "Event created successfully",
  "event": { ... }
}
```

### Register for Event
**POST** `/events/:id/register`

**Headers:** `Authorization: Bearer <token>`

**Response (201):**
```json
{
  "message": "Successfully registered for event",
  "registration": {
    "id": 1,
    "eventId": 1,
    "userId": 5,
    "status": "REGISTERED"
  }
}
```

### Cancel Registration
**DELETE** `/events/:id/register`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Registration cancelled successfully"
}
```

---

## 👤 User Endpoints

### Get Current User Profile
**GET** `/users/me`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "id": 5,
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "VOLUNTEER",
  "zone": { "id": 1, "name": "Bodija" },
  "profile": {
    "totalEvents": 5,
    "totalHours": 20,
    "level": 2,
    "badges": ["First Cleanup", "5 Cleanups"]
  }
}
```

### Update Profile
**PUT** `/users/me`

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+2348012345678",
  "bio": "Passionate about community service"
}
```

### Get My Events
**GET** `/users/me/events`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "events": [
    {
      "id": 1,
      "title": "December Cleanup",
      "eventDate": "2026-01-31",
      "attended": true,
      "hoursContributed": 4
    }
  ]
}
```

### Get My Statistics
**GET** `/users/me/stats`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "totalEvents": 5,
  "totalHours": 20,
  "level": 2,
  "badges": ["First Cleanup", "5 Cleanups"],
  "totalRegistrations": 8,
  "totalAttended": 5,
  "attendanceRate": "62.5",
  "photosUploaded": 12
}
```

---

## 📸 Gallery Endpoints

### Get Photos
**GET** `/gallery`

**Query Parameters:**
- `eventId` - Filter by event (optional)
- `isFeatured` - true/false (optional)
- `limit` - Number of results (default: 50)

**Response (200):**
```json
{
  "photos": [
    {
      "id": 1,
      "fileUrl": "https://res.cloudinary.com/...",
      "caption": "Great cleanup day!",
      "event": { "id": 1, "title": "December Cleanup" },
      "user": { "firstName": "John", "lastName": "Doe" }
    }
  ],
  "total": 120
}
```

### Upload Photo
**POST** `/gallery`

**Headers:** 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Body (FormData):**
- `photo` - Image file
- `eventId` - Event ID (optional)
- `caption` - Photo caption (optional)

**Response (201):**
```json
{
  "message": "Photo uploaded successfully",
  "photo": { ... }
}
```

---

## 📊 Analytics Endpoints

### Get Overview Statistics
**GET** `/analytics/overview`

**Response (200):**
```json
{
  "volunteers": { "total": 1234 },
  "events": { "total": 45, "completed": 38, "upcoming": 7 },
  "impact": {
    "hoursContributed": 5420,
    "trashCollected": 2300,
    "drainagesCleared": 150
  },
  "zones": { "total": 15 }
}
```

### Get Zone Statistics
**GET** `/analytics/zones`

**Response (200):**
```json
{
  "zones": [
    {
      "id": 1,
      "name": "Bodija",
      "volunteers": 120,
      "events": 12,
      "completedEvents": 10
    }
  ]
}
```

---

## 🗺️ Zone Endpoints

### Get All Zones
**GET** `/zones`

**Response (200):**
```json
{
  "zones": [
    {
      "id": 1,
      "name": "Bodija",
      "description": "Bodija area",
      "coordinator": {
        "firstName": "Jane",
        "lastName": "Smith"
      }
    }
  ]
}
```

---

## 📝 Community Request Endpoints

### Submit Request (Public)
**POST** `/requests`

**Body:**
```json
{
  "requesterName": "Community Member",
  "requesterPhone": "+2348012345678",
  "requesterEmail": "member@example.com",
  "zoneId": 1,
  "location": "123 Main Street, Bodija",
  "issueType": "Drainage Blockage",
  "description": "Drainage blocked causing flooding",
  "urgency": "HIGH"
}
```

**Response (201):**
```json
{
  "message": "Request submitted successfully",
  "request": {
    "uuid": "abc-123-def",
    "status": "SUBMITTED"
  },
  "trackingUrl": "/track/abc-123-def"
}
```

### Track Request (Public)
**GET** `/requests/track/:uuid`

**Response (200):**
```json
{
  "uuid": "abc-123-def",
  "status": "APPROVED",
  "issueType": "Drainage Blockage",
  "submittedAt": "2026-01-15",
  "reviewedAt": "2026-01-16"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting

- **Limit:** 100 requests per 15 minutes per IP
- **Header:** `X-RateLimit-Remaining`
- **Response (429):** `{ "error": "Too many requests" }`
