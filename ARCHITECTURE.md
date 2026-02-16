# ElevateAI - Architecture Documentation

## System Architecture

This document describes the overall architecture of ElevateAI, a production-ready AI-powered interview coaching platform.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│                    (React + TypeScript)                         │
├─────────────────────────────────────────────────────────────────┤
│  Pages: Landing, Auth, Dashboard, Interview, Performance, etc.  │
│  Components: Sidebar, Header, Cards, Forms, Charts              │
│  Context: AuthContext for global state management               │
│  Utils: API client, Validation, Helpers                         │
└─────────────────────────────────────────────────────────────────┘
                            ↓↑
                    HTTP / WebSocket
                            ↓↑
┌─────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                          │
│                  (Express + Node.js + TypeScript)               │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Routes: /auth, /interview, /performance                │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Controllers: authController, interviewController, etc.  │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Middleware: Auth, ErrorHandler, RateLimiter            │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Services: Password, AI (Structure for integration)      │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                            ↓↑
                        MongoDB
                            ↓↑
┌─────────────────────────────────────────────────────────────────┐
│                       DATA LAYER                                │
│                    (MongoDB + Mongoose)                         │
├─────────────────────────────────────────────────────────────────┤
│  Models: User, Interview, Performance                           │
│  Collections: users, interviews, performances                   │
│  Indexes: For optimized queries                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Frontend Architecture

### Directory Structure
```
frontend/
├── src/
│   ├── pages/           # Page components (Login, Dashboard, etc.)
│   ├── components/      # Reusable UI components
│   ├── context/         # Context API for global state
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions and API client
│   ├── App.tsx          # Main app component with routing
│   ├── index.tsx        # Entry point
│   └── index.css        # Global styles + Tailwind
├── public/              # Static files
└── package.json         # Dependencies and scripts
```

### State Management
- **AuthContext**: Global authentication state
  - User information
  - JWT token
  - isAuthenticated flag
  - Login/Logout actions

### Data Flow
```
1. User Action
   ↓
2. Component State Update / Context Update
   ↓
3. API Call (via apiClient)
   ↓
4. Backend Response
   ↓
5. Update Context/State
   ↓
6. Re-render Component with New Data
```

## Backend Architecture

### MVC Pattern
```
Request
  ↓
Route Handler
  ↓
Middleware Stack (Auth, Validation, Rate Limit)
  ↓
Controller (Business Logic)
  ↓
Service Layer (Utility Functions)
  ↓
Model (Database Interaction)
  ↓
Database
  ↓
Response
```

### Directory Structure
```
backend/
├── src/
│   ├── models/          # Mongoose schemas
│   ├── controllers/     # Request handlers
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication, validation, errors
│   ├── services/        # Business logic (Password, AI)
│   ├── config/          # Database, JWT configuration
│   ├── server.ts        # Express app setup
│   └── seed.ts          # Sample data script
└── package.json
```

### Request/Response Cycle

#### Authentication Flow
```
1. Register/Login Request
   ↓
2. Validation Middleware
   ↓
3. AuthController.register/login
   ↓
4. Password Hash/Check (PasswordService)
   ↓
5. User Created/Found in Database
   ↓
6. JWT Token Generated (JWTConfig)
   ↓
7. Response (Token + User Data)
   ↓
8. Frontend Stores Token in localStorage
```

#### Protected Route Flow
```
1. Request with Authorization Header
   ↓
2. authenticateToken Middleware
   ↓
3. Extract Token from Header
   ↓
4. Verify Token (JWTConfig.verifyToken)
   ↓
5. If Valid: req.userId set, Continue to Controller
   ↓
6. If Invalid: 401/403 Error Response
```

## Database Design

### Database: MongoDB
- Document-based NoSQL database
- Schema validation with Mongoose

### Collections

#### Users Collection
```
{
  _id: ObjectId
  name: string
  email: string (unique)
  username: string (unique)
  mobile: string
  password: string (hashed)
  currentRole: string
  targetRole: string
  experience: number
  skills: [string]
  education: string
  achievements: [string]
  linkedin: string
  github: string
  codingLinks: [string]
  resumeUrl: string
  profileCompletion: number (0-100)
  role: string (user/admin)
  createdAt: date
  updatedAt: date
}

Indexes: email (unique), username (unique), userId
```

#### Interviews Collection
```
{
  _id: ObjectId
  userId: ObjectId (ref User)
  difficulty: string (Easy/Medium/Hard)
  type: string (Technical/HR/Behavioral/System Design/Mixed)
  mode: string (Resume-Based/Role-Based/Combined)
  questions: [{
    id: string
    question: string
    category: string
  }]
  answers: [{
    questionId: string
    answer: string
    duration: number
  }]
  score: number (0-100)
  technicalScore: number (0-100)
  communicationScore: number (0-100)
  confidenceScore: number (0-100)
  feedback: {
    summary: string
    strengths: [string]
    improvements: [string]
  }
  status: string (ongoing/completed/abandoned)
  startedAt: date
  completedAt: date
  createdAt: date
}

Indexes: userId, status, createdAt
```

#### Performances Collection
```
{
  _id: ObjectId
  userId: ObjectId (ref User)
  interviewId: ObjectId (ref Interview)
  overallScore: number (0-100)
  strengths: [string]
  weaknesses: [string]
  aiSummary: string
  skillsBreakdown: [{
    skill: string
    score: number
  }]
  createdAt: date
  updatedAt: date
}

Indexes: userId, interviewId, createdAt
```

## API Architecture

### API Design Principles
- RESTful endpoints
- Consistent naming conventions
- Proper HTTP status codes
- JSON request/response format
- Error handling with meaningful messages

### API Endpoints Hierarchy
```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   ├── GET /profile
│   └── PUT /profile
├── /interview
│   ├── POST /start
│   ├── POST /submit-answer
│   ├── POST /complete
│   ├── GET /:interviewId
│   └── GET / (history)
└── /performance
    ├── GET /overview
    ├── GET /analytics
    └── GET /:performanceId
```

### Response Format
```typescript
// Success Response
{
  success: true,
  message: "Operation successful",
  data: { ...response_data }
}

// Error Response
{
  success: false,
  message: "Error description",
  error: { ...error_details }
}
```

## Security Architecture

### Authentication & Authorization
```
┌─────────────────┐
│  User Credentials
│  (Email/Password)
└──────────┬──────┘
           ↓
    ┌─────────────┐
    │ Validate    │
    │ & Hash Pwd  │
    └──────┬──────┘
           ↓
    ┌─────────────┐
    │ Generate    │
    │ JWT Token   │
    └──────┬──────┘
           ↓
    ┌─────────────┐
    │ Return Token│
    │ to Client   │
    └──────┬──────┘
           ↓
    ┌──────────────────┐
    │ Client stores in │
    │ localStorage     │
    └──────┬───────────┘
           ↓
    ┌──────────────────┐
    │ Include in       │
    │ Authorization    │
    │ Header           │
    └──────┬───────────┘
           ↓
    ┌──────────────────┐
    │ Server verifies  │
    │ token            │
    └──────┬───────────┘
           ↓
    ┌──────────────────┐
    │ Grant access to  │
    │ Protected Routes │
    └──────────────────┘
```

### Security Features
1. **JWT Tokens**: Stateless, secure authentication
2. **Password Hashing**: bcryptjs with 10 salt rounds
3. **Rate Limiting**: 100 requests/15 min globally
4. **Input Validation**: Express-validator on all routes
5. **CORS**: Configurable origin restrictions
6. **Helmet**: Security HTTP headers
7. **Error Messages**: Generic error responses (no info leakage)

## Scalability Considerations

### Current Implementation (Single Server)
- Suitable for up to 10,000 concurrent users
- MongoDB on local machine or Atlas

### Future Scaling Options

#### Horizontal Scaling
```
Load Balancer (Nginx)
  ├── Server Instance 1
  ├── Server Instance 2
  └── Server Instance 3
        ↓
    MongoDB Replica Set
```

#### Database Scaling
```
MongoDB Sharding:
Shard 1: Users A-M
Shard 2: Users N-Z
Shard 3: Performance data
```

#### Caching Layer
```
Backend
  ├── Redis Cache
  │   └── Cache frequently accessed data
  └── Database
```

#### CDN for Static Assets
```
CloudFlare/AWS CloudFront
  └── Serve frontend assets from edge locations
```

## AI Service Architecture

The application has a structured service layer ready for AI integration:

```
┌──────────────────────┐
│  User Interview Data │
└──────────┬───────────┘
           ↓
┌──────────────────────────────────────┐
│     AI Service Module (aiService.ts) │
├──────────────────────────────────────┤
│ 1. generateQuestions()               │
│    - Takes: difficulty, type, count  │
│    - Returns: AI-generated questions │
│                                      │
│ 2. evaluateAnswers()                 │
│    - Takes: questions, answers       │
│    - Returns: Numerical scores       │
│                                      │
│ 3. generateFeedback()                │
│    - Takes: scores, answers          │
│    - Returns: Personalized feedback  │
└──────────┬───────────────────────────┘
           ↓
    ┌─────────────────┐
    │ AI API (Claude, │
    │ OpenAI, etc.)   │
    └─────────────────┘
```

### Integration Steps
1. Create account with LLM provider (OpenAI, Anthropic, etc.)
2. Get API key and add to .env
3. Update functions in `src/services/aiService.ts`
4. Add error handling and response parsing
5. Implement caching for cost optimization
6. Test with sample data
7. Monitor usage and costs

## Error Handling Architecture

```
Client Request
     ↓
Route Handler
     ↓
Middleware Chain
     ↓
Controller
     ↓
Service/Model
     ↓
Database
     ↓
Error Occurs?
     ├─→ Yes: Throw/Pass Error
     │         ↓
     │     Error Middleware
     │         ↓
     │     Format Error
     │         ↓
     │     Send Error Response
     │
     └─→ No: Return Data
               ↓
           Send Success Response
```

## Monitoring & Logging

### Recommended Tools
- **Logging**: Winston or Morgan
- **Monitoring**: New Relic or Datadog
- **Performance**: APM tools
- **Error Tracking**: Sentry

### Metrics to Track
- API response times
- Error rates
- Database query performance
- User authentication attempts
- Interview completion rates

---

**Version**: 1.0.0
**Last Updated**: February 13, 2026
