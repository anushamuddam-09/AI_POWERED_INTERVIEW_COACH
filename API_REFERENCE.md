# ElevateAI - API Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. User Registration
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "mobile": "+1234567890",
  "password": "SecurePass@123",
  "currentRole": "Junior Developer",
  "targetRole": "Senior Developer",
  "experience": 2,
  "skills": ["JavaScript", "React", "Node.js"],
  "education": "B.Tech Computer Science"
}
```

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65b2a1c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe"
  }
}
```

**Error Response (400/500):**
```json
{
  "message": "Email already exists",
  "errors": [...]
}
```

---

### 2. User Login
**POST** `/auth/login`

Authenticate user and get JWT token.

**Request Body:**
```json
{
  "emailOrUsername": "john@example.com",
  "password": "SecurePass@123",
  "rememberMe": true
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65b2a1c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "message": "Invalid credentials"
}
```

---

### 3. Get User Profile
**GET** `/auth/profile`

Retrieve current user's profile information.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "_id": "65b2a1c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "mobile": "+1234567890",
    "currentRole": "Junior Developer",
    "targetRole": "Senior Developer",
    "experience": 2,
    "skills": ["JavaScript", "React", "Node.js"],
    "education": "B.Tech Computer Science",
    "achievements": ["AWS Certified", "React Master"],
    "linkedin": "https://linkedin.com/in/johndoe",
    "github": "https://github.com/johndoe",
    "resumeUrl": "https://...",
    "profileCompletion": 85,
    "role": "user",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-20T14:45:00Z"
  }
}
```

---

### 4. Update User Profile
**PUT** `/auth/profile`

Update user profile information.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "mobile": "+9876543210",
  "currentRole": "Senior Developer",
  "targetRole": "Tech Lead",
  "experience": 5,
  "skills": ["JavaScript", "TypeScript", "React", "Node.js", "MongoDB"],
  "education": "M.Tech Computer Science",
  "linkedin": "https://linkedin.com/in/janedoe",
  "github": "https://github.com/janedoe"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    ...updated_user_data
  }
}
```

---

## Interview Endpoints

### 5. Start Interview
**POST** `/interview/start`

Initiate a new interview session with AI-generated questions.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "difficulty": "Medium",
  "type": "Technical",
  "mode": "Resume-Based",
  "numberOfQuestions": 5,
  "timeLimit": 30
}
```

**Valid Values:**
- difficulty: "Easy" | "Medium" | "Hard"
- type: "Technical" | "HR" | "Behavioral" | "System Design" | "Mixed"
- mode: "Resume-Based" | "Role-Based" | "Combined"
- numberOfQuestions: 1-20
- timeLimit: 5-180 (minutes)

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Interview started",
  "interview": {
    "id": "65b2a1c3d4e5f6g7h8i9j0l2",
    "questions": [
      {
        "id": "q1",
        "question": "Tell me about your most challenging project",
        "category": "Technical"
      },
      {
        "id": "q2",
        "question": "How do you handle conflicts with team members?",
        "category": "HR"
      }
    ],
    "timeLimit": 30
  }
}
```

---

### 6. Submit Answer
**POST** `/interview/submit-answer`

Submit an answer to an interview question.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "interviewId": "65b2a1c3d4e5f6g7h8i9j0l2",
  "questionId": "q1",
  "answer": "In my previous role, I led a team to develop a real-time chat application using Node.js and React...",
  "duration": 45
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Answer submitted"
}
```

---

### 7. Complete Interview
**POST** `/interview/complete`

Finalize interview and get AI-generated performance feedback.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "interviewId": "65b2a1c3d4e5f6g7h8i9j0l2"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Interview completed",
  "performance": {
    "score": 78,
    "technicalScore": 80,
    "communicationScore": 75,
    "confidenceScore": 78,
    "feedback": {
      "summary": "Great job! You demonstrated solid technical knowledge and good communication skills.",
      "strengths": [
        "Clear explanation of concepts",
        "Good examples from experience",
        "Confident delivery"
      ],
      "improvements": [
        "Could improve on confidence in coding questions",
        "Work on speaking pace",
        "Think more deeply before answering"
      ]
    }
  }
}
```

---

### 8. Get Interview Details
**GET** `/interview/:interviewId`

Retrieve details of a specific interview.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "interview": {
    "_id": "65b2a1c3d4e5f6g7h8i9j0l2",
    "userId": "65b2a1c3d4e5f6g7h8i9j0k1",
    "difficulty": "Medium",
    "type": "Technical",
    "mode": "Resume-Based",
    "questions": [...],
    "answers": [...],
    "score": 78,
    "technicalScore": 80,
    "communicationScore": 75,
    "confidenceScore": 78,
    "feedback": {...},
    "status": "completed",
    "startedAt": "2024-01-20T10:00:00Z",
    "completedAt": "2024-01-20T10:30:00Z"
  }
}
```

---

### 9. Get Interview History
**GET** `/interview?page=1&limit=10`

Retrieve user's interview history with pagination.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- page: Integer (default: 1)
- limit: Integer (default: 10, max: 50)

**Response (200 OK):**
```json
{
  "success": true,
  "interviews": [
    {
      "_id": "65b2a1c3d4e5f6g7h8i9j0l2",
      "difficulty": "Medium",
      "type": "Technical",
      "score": 78,
      "completedAt": "2024-01-20T10:30:00Z",
      "status": "completed"
    }
  ],
  "pagination": {
    "total": 15,
    "page": 1,
    "pages": 2
  }
}
```

---

## Performance Endpoints

### 10. Get Performance Overview
**GET** `/performance/overview`

Get user's overall performance statistics.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "stats": {
    "totalInterviews": 5,
    "averageScore": 76,
    "highestScore": 85,
    "practicePoints": 50
  },
  "latestPerformance": {
    "_id": "65b2a1c3d4e5f6g7h8i9j0p3",
    "overallScore": 78,
    "strengths": ["Technical understanding", "Clear explanations"],
    "weaknesses": ["Confidence", "Speaking pace"],
    "aiSummary": "Good overall performance with room for improvement in communication.",
    "skillsBreakdown": [
      { "skill": "Technical", "score": 80 },
      { "skill": "Communication", "score": 75 },
      { "skill": "Confidence", "score": 78 }
    ]
  }
}
```

---

### 11. Get Detailed Performance
**GET** `/performance/:performanceId`

Retrieve detailed performance analysis for a specific interview.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "performance": {
    "_id": "65b2a1c3d4e5f6g7h8i9j0p3",
    "userId": "65b2a1c3d4e5f6g7h8i9j0k1",
    "interviewId": "65b2a1c3d4e5f6g7h8i9j0l2",
    "overallScore": 78,
    "strengths": [
      "Clear explanation of concepts",
      "Good examples",
      "Confident delivery"
    ],
    "weaknesses": [
      "Could be more concise",
      "Speaking pace was a bit fast"
    ],
    "aiSummary": "Overall good performance...",
    "skillsBreakdown": [
      { "skill": "Technical", "score": 80 },
      { "skill": "Communication", "score": 75 },
      { "skill": "Confidence", "score": 78 }
    ],
    "createdAt": "2024-01-20T10:35:00Z"
  },
  "interview": {
    "difficulty": "Medium",
    "type": "Technical",
    "mode": "Resume-Based"
  }
}
```

---

### 12. Get Progress Analytics
**GET** `/performance/analytics`

Get user's progress analytics over time.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "scoreTrend": [
    {
      "date": "2024-01-15T10:00:00Z",
      "score": 70
    },
    {
      "date": "2024-01-18T11:00:00Z",
      "score": 75
    },
    {
      "date": "2024-01-20T10:30:00Z",
      "score": 78
    }
  ],
  "skillsData": {
    "technical": 78,
    "communication": 75,
    "confidence": 76
  },
  "totalInterviews": 5
}
```

---

## Error Codes

### Common HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Server Error | Internal server error |

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": "ERROR_CODE",
    "details": "Additional error information"
  }
}
```

---

## Rate Limiting

- **Global Limit**: 100 requests per 15 minutes per IP
- **Login Limit**: 5 attempts per 15 minutes
- **Interview Limit**: 10 interviews per hour

Rate limit information is returned in response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1642765800
```

---

## Pagination

For endpoints that support pagination:

**Request:**
```
GET /interview?page=2&limit=15
```

**Response includes:**
```json
{
  "pagination": {
    "total": 45,
    "page": 2,
    "pages": 3,
    "limit": 15
  }
}
```

---

## Examples

### Complete Interview Flow

1. **Register**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "mobile": "+1234567890",
    "password": "SecurePass@123",
    "targetRole": "Senior Developer"
  }'
```

2. **Start Interview**
```bash
curl -X POST http://localhost:5000/api/interview/start \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "difficulty": "Medium",
    "type": "Technical",
    "mode": "Resume-Based",
    "numberOfQuestions": 5,
    "timeLimit": 30
  }'
```

3. **Submit Answers**
```bash
curl -X POST http://localhost:5000/api/interview/submit-answer \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "interviewId": "<interview_id>",
    "questionId": "q1",
    "answer": "Your answer here",
    "duration": 45
  }'
```

4. **Complete Interview**
```bash
curl -X POST http://localhost:5000/api/interview/complete \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "interviewId": "<interview_id>"
  }'
```

---

**Version**: 1.0.0
**Last Updated**: February 13, 2026
