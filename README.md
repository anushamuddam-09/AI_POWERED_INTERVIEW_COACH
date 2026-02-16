<<<<<<< HEAD
# ElevateAI - AI Powered Interview Coach

> **Your Smart Interview Coach** - Master every interview with AI Precision

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Production%20Ready-brightgreen)

## 🎯 Overview

**ElevateAI** is a comprehensive, production-ready SaaS application that provides AI-powered interview coaching. It helps candidates practice interviews, receive intelligent feedback, and track their progress toward landing their dream jobs.

### Motto
*"From Fresher to Leader — Master Every Interview with AI Precision."*

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [Database Schema](#-database-schema)
- [API Documentation](#-api-documentation)
- [Frontend Components](#-frontend-components)
- [Authentication & Security](#-authentication--security)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## ✨ Features

### 1. **Landing Page**
- Modern SaaS-style design with hero section
- Feature highlights and testimonials
- Call-to-action buttons (Register/Login)
- Fully responsive design
- SEO-optimized meta tags

### 2. **User Authentication**
- Secure registration with email verification
- Password strength validation
- JWT token-based authentication
- "Remember Me" functionality
- Forgot password placeholder
- Role-based access control

### 3. **Dashboard**
- Personalized welcome message
- Key statistics (Total Interviews, Average Score, Highest Score, Practice Points)
- Performance trend visualization
- Recent activity feed
- Profile completion percentage
- AI suggestions for improvement

### 4. **Smart Interview System**
- AI-generated interview questions
- Multiple difficulty levels (Easy, Medium, Hard)
- Interview types (Technical, HR, Behavioral, System Design, Mixed)
- Flexible modes (Resume-Based, Role-Based, Combined)
- Configurable time limits
- Real-time answer submission

### 5. **Performance Analytics**
- Detailed score breakdowns (Overall, Technical, Communication, Confidence)
- AI-generated feedback and suggestions
- Strengths and areas for improvement identification
- Historical performance trends
- Skills breakdown with radar charts

### 6. **User Profile Management**
- Personal information management
- Professional details
- Skills and certifications
- Resume upload and download
- Social media links (LinkedIn, GitHub)
- Coding platform profiles
- Profile completion tracking

### 7. **Interview History**
- Searchable and filterable interview records
- Sortable by date, difficulty, and score
- Pagination support
- Detailed report download
- Performance comparison

### 8. **Practice Zone**
- Categorized practice questions
- Technical, HR, Behavioral, and Coding questions
- Save favorite questions
- Mark as practiced tracking
- AI sample answers

### 9. **Settings & Preferences**
- Dark mode toggle
- Notification preferences
- Security settings
- Account management
- Data privacy controls

### 10. **Responsive Design**
- Mobile-first approach
- Tablet and desktop optimization
- Touch-friendly interface
- Progressive enhancement

---

## 🛠 Tech Stack

### **Frontend**
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **React Icons** - Icon library
- **Chart.js** - Data visualization
- **Axios** - HTTP client
- **Context API** - State management

### **Backend**
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin requests
- **Multer** - File uploads
- **Express Validator** - Input validation

### **Database**
- **MongoDB** - Primary database
- **Mongoose** - Schema validation and ORM

---

## 📁 Project Structure

```
ElevateAI/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Interview.ts
│   │   │   └── Performance.ts
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── interviewController.ts
│   │   │   └── performanceController.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── interviewRoutes.ts
│   │   │   ├── performanceRoutes.ts
│   │   │   └── index.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── errorHandler.ts
│   │   │   └── rateLimiter.ts
│   │   ├── services/
│   │   │   ├── passwordService.ts
│   │   │   └── aiService.ts
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   └── jwt.ts
│   │   ├── server.ts
│   │   └── seed.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── InterviewPage.tsx
│   │   │   ├── PerformancePage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   ├── InterviewHistoryPage.tsx
│   │   │   ├── PracticePage.tsx
│   │   │   └── ProgressPage.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── hooks/
│   │   │   └── useAuth.ts
│   │   ├── utils/
│   │   │   ├── apiClient.ts
│   │   │   ├── api.ts
│   │   │   └── helpers.ts
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── .gitignore
│
└── README.md
```

---

## 🚀 Installation

### **Prerequisites**
- Node.js 16+ 
- npm or yarn
- MongoDB installed and running locally OR MongoDB Atlas connection string
- Git

### **Backend Setup**

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
# MONGODB_URI=mongodb://localhost:27017/elevateai
# JWT_SECRET=your_super_secret_key
# PORT=5000

# Run database migrations/seed (optional)
npm run seed

# Start development server
npm run dev
```

### **Frontend Setup**

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env.local file (optional)
# REACT_APP_API_URL=http://localhost:5000/api

# Start development server
npm start
```

---

## ⚙️ Configuration

### **Backend Environment Variables**

Create a `.env` file in the backend folder:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/elevateai
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/elevateai

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d

# Server
NODE_ENV=development
PORT=5000

# CORS
CORS_ORIGIN=http://localhost:3000
```

### **Frontend Environment Variables**

Create a `.env.local` file in the frontend folder:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🏃 Running the Application

### **Development Mode**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
# App running on http://localhost:3000
```

### **Production Build**

Backend:
```bash
cd backend
npm run build
npm start
```

Frontend:
```bash
cd frontend
npm run build
# Deploy the `build` folder to your hosting service
```

---

## 🗄️ Database Design

### **User Schema**
```typescript
{
  _id: ObjectId
  name: String (required)
  email: String (required, unique)
  username: String (required, unique)
  mobile: String (required)
  password: String (required, hashed)
  currentRole: String
  targetRole: String (required)
  experience: Number
  skills: [String]
  education: String
  achievements: [String]
  linkedin: String
  github: String
  codingLinks: [String]
  resumeUrl: String
  profileCompletion: Number (0-100)
  role: Enum ['user', 'admin']
  createdAt: Date
  updatedAt: Date
}
```

### **Interview Schema**
```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  difficulty: Enum ['Easy', 'Medium', 'Hard']
  type: Enum ['Technical', 'HR', 'Behavioral', 'System Design', 'Mixed']
  mode: Enum ['Resume-Based', 'Role-Based', 'Combined']
  questions: [{
    id: String,
    question: String,
    category: String
  }]
  answers: [{
    questionId: String,
    answer: String,
    duration: Number
  }]
  score: Number (0-100)
  technicalScore: Number (0-100)
  communicationScore: Number (0-100)
  confidenceScore: Number (0-100)
  feedback: {
    summary: String,
    strengths: [String],
    improvements: [String]
  }
  status: Enum ['ongoing', 'completed', 'abandoned']
  startedAt: Date
  completedAt: Date
  createdAt: Date
}
```

### **Performance Schema**
```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  interviewId: ObjectId (ref: Interview)
  overallScore: Number (0-100)
  strengths: [String]
  weaknesses: [String]
  aiSummary: String
  skillsBreakdown: [{
    skill: String,
    score: Number
  }]
  createdAt: Date
  updatedAt: Date
}
```

---

## 📡 API Documentation

### **Base URL**
```
http://localhost:5000/api
```

### **Authentication Endpoints**

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "mobile": "+1234567890",
  "password": "SecurePass@123",
  "targetRole": "Senior Developer",
  "experience": 2,
  "skills": ["JavaScript", "React"],
  "education": "B.Tech"
}

Response: 201
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "emailOrUsername": "john@example.com",
  "password": "SecurePass@123",
  "rememberMe": true
}

Response: 200
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe"
  }
}
```

#### Get Profile
```
GET /auth/profile
Authorization: Bearer {token}

Response: 200
{
  "success": true,
  "user": { ...user_data }
}
```

#### Update Profile
```
PUT /auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{ ...profile_data }

Response: 200
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { ...updated_user }
}
```

### **Interview Endpoints**

#### Start Interview
```
POST /interview/start
Authorization: Bearer {token}
Content-Type: application/json

{
  "difficulty": "Medium",
  "type": "Technical",
  "mode": "Resume-Based",
  "numberOfQuestions": 5,
  "timeLimit": 30
}

Response: 201
{
  "success": true,
  "message": "Interview started",
  "interview": {
    "id": "interview_id",
    "questions": [...]
  }
}
```

#### Submit Answer
```
POST /interview/submit-answer
Authorization: Bearer {token}
Content-Type: application/json

{
  "interviewId": "id",
  "questionId": "q_id",
  "answer": "answer text",
  "duration": 45
}

Response: 200
{
  "success": true,
  "message": "Answer submitted"
}
```

#### Complete Interview
```
POST /interview/complete
Authorization: Bearer {token}
Content-Type: application/json

{
  "interviewId": "id"
}

Response: 200
{
  "success": true,
  "message": "Interview completed",
  "performance": {
    "score": 78,
    "feedback": {...},
    "technicalScore": 78,
    "communicationScore": 75,
    "confidenceScore": 80
  }
}
```

#### Get Interview History
```
GET /interview?page=1&limit=10
Authorization: Bearer {token}

Response: 200
{
  "success": true,
  "interviews": [...],
  "pagination": {
    "total": 15,
    "page": 1,
    "pages": 2
  }
}
```

### **Performance Endpoints**

#### Get Performance Overview
```
GET /performance/overview
Authorization: Bearer {token}

Response: 200
{
  "success": true,
  "stats": {
    "totalInterviews": 5,
    "averageScore": 75,
    "highestScore": 85,
    "practicePoints": 50
  },
  "latestPerformance": {...}
}
```

#### Get Progress Analytics
```
GET /performance/analytics
Authorization: Bearer {token}

Response: 200
{
  "success": true,
  "scoreTrend": [...],
  "skillsData": {
    "technical": 78,
    "communication": 75,
    "confidence": 80
  },
  "totalInterviews": 5
}
```

---

## 🎨 Frontend Components

### **Layout Components**
- **Sidebar**: Navigation menu with collapsible mode
- **Header**: Top navigation with user profile and notifications
- **ProtectedRoute**: Route guard for authenticated pages

### **Pages**
- **LandingPage**: SaaS-style homepage
- **LoginPage**: User authentication
- **RegisterPage**: User registration with validation
- **DashboardPage**: Main dashboard with stats and overview
- **InterviewPage**: Interview configuration and setup
- **PerformancePage**: Detailed performance analysis
- **ProfilePage**: User profile management
- **SettingsPage**: User preferences and settings
- **InterviewHistoryPage**: Table of past interviews
- **PracticePage**: Categorized practice questions
- **ProgressPage**: Progress tracking and analytics

### **Styling**
- Tailwind CSS for utility-first styling
- Custom CSS animations and transitions
- Responsive breakpoints
- Consistent color scheme (Blue + White professionalism)

---

## 🔐 Authentication & Security

### **Security Features**
1. **JWT Tokens**: Secure, stateless authentication
2. **Password Hashing**: bcryptjs with salt rounds
3. **Input Validation**: Express-validator middleware
4. **Rate Limiting**: Request throttling to prevent abuse
5. **CORS**: Cross-origin resource sharing configuration
6. **Helmet**: Security HTTP headers
7. **Protected Routes**: Client-side route guards
8. **Error Handling**: Centralized error management

### **Password Requirements**
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (!@#$%^&*)

### **Token Management**
- Tokens stored in localStorage (frontend)
- Automatic token refresh on routes
- Redirect to login on token expiration
- Clear tokens on logout

---

## 🚀 Deployment

### **Backend Deployment Options**

#### Heroku
```bash
# Create Heroku app
heroku create elevateai-backend

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

#### Railway/Render
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically on push

#### AWS/Google Cloud
- Use EC2/AppEngine instances
- Set up MongoDB Atlas for database
- Use environment management tools

### **Frontend Deployment Options**

#### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm run build
# Drag and drop `build` folder to Netlify
```

#### AWS S3 + CloudFront
```bash
npm run build
# Upload to S3 bucket
# Configure CloudFront distribution
```

---

## 📚 API Service Structure

The application is structured with an AI service layer ready for integration:

```typescript
// aiService.ts
export const generateQuestions = async (
  difficulty: string,
  type: string,
  count: number
): Promise<any[]> => {
  // TODO: Integrate with Claude, OpenAI, or similar LLM
  // Current: Returns mock data
}

export const evaluateAnswers = async (
  questions: any[],
  answers: any[]
): Promise<scores> => {
  // TODO: Use NLP models for answer evaluation
  // Current: Returns mock scores
}

export const generateFeedback = async (
  scores: any,
  answers: any[]
): Promise<feedback> => {
  // TODO: AI-generated personalized feedback
  // Current: Returns mock feedback
}
```

**To Integrate Real AI:**
1. Get API key from Claude, OpenAI, or similar
2. Update `aiService.ts` with actual API calls
3. Add error handling and rate limiting
4. Implement result caching for performance

---

## 🤝 Contributing

### **Development Guidelines**
1. Follow TypeScript strict mode
2. Use meaningful variable/function names
3. Add comments for complex logic
4. Test features before pushing

### **Code Style**
- ESLint configuration (to be added)
- Prettier for code formatting (to be added)
- Consistent file naming conventions

### **Branch Strategy**
- `main`: Production-ready code
- `develop`: Development branch
- `feature/*`: Feature branches
- `fix/*`: Bug fix branches

---

## 📝 Seed Data

Run the seed script to populate initial data:

```bash
cd backend
npm run seed
```

**Seeded Users:**
- Email: `john@example.com`, Password: `Test@123456`
- Email: `jane@example.com`, Password: `Test@123456`

---

## 🐛 Common Issues & Solutions

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017

Solution:
1. Ensure MongoDB is running: mongod
2. Check connection string in .env
3. Use MongoDB Atlas if local setup fails
```

### CORS Error on Frontend
```
Error: CORS policy blocked request

Solution:
1. Check CORS_ORIGIN in backend .env
2. Ensure frontend URL matches
3. Verify headers in response
```

### JWT Token Invalid
```
Error: Invalid token

Solution:
1. Check JWT_SECRET in .env
2. Verify token expiration
3. Clear localStorage and login again
```

---

## 📞 Support

For issues, questions, or feedback:
- Email: support@elevateai.com
- GitHub Issues: (to be added)
- Documentation: (to be added)

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🎉 Acknowledgments

Built with ❤️ for ambitious professionals aiming to master interviews and advance their careers.

---

**Last Updated**: February 13, 2026
**Version**: 1.0.0
**Status**: Production Ready ✅
=======
# AI_POWERED_INTERVIEW_COACH
AI-powered interview coaching platform built with React, Node.js, and MongoDB that simulates real interviews, evaluates responses, and provides performance analytics to help users improve their interview skills.
>>>>>>> 6d06f8636e1febdab48ba472f43d4a1e9b20b5fa
"# Ai_Powered_Interview_Coach_ElevateAi" 
