# 🚀 Tripo - Backend API

RESTful API for the Tripo trip planning application. Built with Node.js, Express, and MongoDB.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![Express](https://img.shields.io/badge/Express-5.2.1-000000?style=flat-square&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-9.0.1-47A248?style=flat-square&logo=mongodb)

---

## ✨ Features

- 🔐 **JWT Authentication** - Secure user authentication with bcrypt
- 🗺️ **Trip Management** - CRUD operations for trips
- 📅 **Itinerary System** - Day-by-day activity planning
- 💰 **Expense Tracking** - Track and categorize expenses
- 📸 **Photo Storage** - Base64 image storage with compression
- ✈️ **Booking Management** - Flight and hotel bookings
- 💬 **Real-time Messaging** - Trip collaboration chat
- 👥 **User Collaboration** - Multi-user trip sharing
- 🔒 **Protected Routes** - Middleware-based authorization

---

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express 5.2.1** - Web framework
- **MongoDB/Mongoose 9.0.1** - Database and ODM
- **bcryptjs 3.0.3** - Password hashing
- **jsonwebtoken 9.0.3** - JWT authentication
- **cors 2.8.5** - Cross-origin resource sharing
- **dotenv 17.2.3** - Environment configuration

---

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/tripo-backend.git
cd tripo-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create environment file
```bash
cp .env.example .env
```

Edit `.env` and add:
```bash
MONGO_URI=mongodb://localhost:27017/tripo
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5001
```

### 4. Start the server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:5001`

---

## 📦 Available Scripts

```bash
npm start        # Start production server
npm run dev      # Start development server with nodemon
npm run seed     # Seed database with sample data
```

---

## 📁 Project Structure

```
server/
├── models/              # Mongoose schemas
│   ├── User.js
│   ├── Trip.js
│   ├── Itinerary.js
│   ├── Expense.js
│   ├── Photo.js
│   └── ...
├── controllers/         # Route handlers
│   ├── authController.js
│   ├── tripController.js
│   └── ...
├── routes/             # API routes
│   ├── authRoutes.js
│   ├── tripRoutes.js
│   └── ...
├── middleware/         # Custom middleware
│   └── authMiddleware.js
├── server.js           # Entry point
├── seed.js             # Database seeding
└── .env                # Environment variables
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```bash
# Database
MONGO_URI=mongodb://localhost:27017/tripo
# Or use MongoDB Atlas:
# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/tripo

# JWT Secret (use a long random string)
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters

# Server Port
PORT=5001

# Optional: Node Environment
NODE_ENV=development
```

---

## 🌐 API Endpoints

### Authentication
```
POST   /api/auth/register    # Register new user
POST   /api/auth/login        # Login user
```

### Trips (Protected)
```
GET    /api/trips             # Get all user trips
POST   /api/trips             # Create new trip
GET    /api/trips/:id         # Get trip by ID
PUT    /api/trips/:id         # Update trip
DELETE /api/trips/:id         # Delete trip
POST   /api/trips/:id/collaborators           # Add collaborator
DELETE /api/trips/:id/collaborators/:userId   # Remove collaborator
```

### Itinerary (Protected)
```
GET    /api/itinerary/:tripId                              # Get trip itinerary
POST   /api/itinerary                                      # Add activity
PUT    /api/itinerary/:tripId/:itineraryId/:activityId    # Update activity
DELETE /api/itinerary/:tripId/:itineraryId/:activityId    # Delete activity
PUT    /api/itinerary/:tripId/:itineraryId/:activityId/complete  # Mark complete
```

### Expenses (Protected)
```
GET    /api/expenses/:tripId  # Get trip expenses
POST   /api/expenses          # Add expense
DELETE /api/expenses/:id      # Delete expense
```

### Photos (Protected)
```
GET    /api/photos/:tripId    # Get trip photos
POST   /api/photos            # Upload photo
PUT    /api/photos/:id        # Update photo
DELETE /api/photos/:id        # Delete photo
```

### Bookings (Protected)
```
GET    /api/bookings/:tripId  # Get trip bookings
POST   /api/bookings          # Create booking
```

### Messages (Protected)
```
GET    /api/messages/:tripId  # Get trip messages
POST   /api/messages/:tripId  # Send message
```

### Admin (Protected - Admin Only)
```
GET    /api/admin/stats           # System statistics
GET    /api/admin/destinations    # Manage destinations
POST   /api/admin/destinations    # Add destination
GET    /api/admin/partnerships    # Manage partnerships
```

### Feedback
```
POST   /api/feedback          # Submit feedback
GET    /api/feedback          # Get all feedback (admin)
```

---

## 🔒 Authentication

### Register
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

### Using Protected Routes
```bash
GET /api/trips
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 💾 Database Models

### User
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (default: 'user'),
  createdAt: Date
}
```

### Trip
```javascript
{
  destination: String (required),
  startDate: Date (required),
  endDate: Date (required),
  budget: Number,
  userId: ObjectId (ref: User),
  collaborators: [ObjectId] (ref: User),
  createdAt: Date
}
```

### Itinerary
```javascript
{
  tripId: ObjectId (ref: Trip),
  date: Date (required),
  activities: [{
    description: String,
    time: String,
    location: String,
    type: String,
    cost: Number,
    isCompleted: Boolean,
    actualCost: Number
  }]
}
```

### Expense
```javascript
{
  tripId: ObjectId (ref: Trip),
  description: String (required),
  amount: Number (required),
  category: String (required),
  date: Date,
  addedBy: ObjectId (ref: User)
}
```

### Photo
```javascript
{
  tripId: ObjectId (ref: Trip),
  imageUrl: String (required, base64),
  caption: String,
  location: String,
  date: Date,
  uploadedBy: ObjectId (ref: User)
}
```

---

## 🔧 Middleware

### authMiddleware
Protects routes by verifying JWT tokens:

```javascript
// Usage in routes
router.get('/trips', authMiddleware, tripController.getTrips);
```

Checks for:
- Valid JWT token in Authorization header
- Token expiration
- User existence

---

## 🌱 Seeding Database

To populate the database with sample data:

```bash
npm run seed
```

This creates:
- 2 sample users (user and admin)
- 3 sample trips
- Sample itineraries, expenses, and photos

**Default Users:**
```
User Account:
Email: user@example.com
Password: password123

Admin Account:
Email: admin@example.com
Password: admin123
```

---

## 🚀 Deployment

### Environment Setup
```bash
# Production environment variables
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/tripo
JWT_SECRET=production_secret_key_very_long_and_random
PORT=5001
NODE_ENV=production
```

### Deploy to Render
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### Deploy to Heroku
```bash
heroku create tripo-api
heroku config:set MONGO_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
git push heroku main
```

---

## 🔒 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ CORS configuration
- ✅ Environment variable protection
- ✅ Input validation
- ✅ MongoDB injection prevention (Mongoose)

---

## 🧪 Testing

### Test with cURL

**Register:**
```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"Test123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

**Get Trips:**
```bash
curl http://localhost:5001/api/trips \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

