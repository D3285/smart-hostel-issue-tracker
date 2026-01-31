# API Testing Guide - Smart Hostel System

## Using Postman or cURL

### Base URL
```
http://localhost:5000/api
```

---

## 1. Authentication Endpoints

### Register New User
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Student",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "hostel": "Hostel A",
  "block": "Block 1",
  "room": "101"
}
```

**Response**: 
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Student",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**: Same as register

### Get Current User
```bash
GET /auth/me
Authorization: Bearer <your_token>
```

---

## 2. Issue Endpoints

### Create Issue
```bash
POST /issues
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "title": "Leaking tap in bathroom",
  "description": "The tap in bathroom 101 is continuously leaking water",
  "category": "plumbing",
  "priority": "high",
  "visibility": "private",
  "block": "Block 1",
  "room": "101",
  "media": []
}
```

**Response**:
```json
{
  "message": "Issue created successfully",
  "issue": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Leaking tap in bathroom",
    "description": "The tap in bathroom 101...",
    "category": "plumbing",
    "priority": "high",
    "status": "reported",
    "visibility": "private",
    "reporter": {...},
    "hostel": "507f1f77bcf86cd799439010",
    "block": "Block 1",
    "room": "101",
    "createdAt": "2024-02-01T10:30:00Z"
  }
}
```

### Get All Issues
```bash
GET /issues
Authorization: Bearer <your_token>

# With filters:
GET /issues?status=reported&category=plumbing&priority=high
```

### Get Issue Details
```bash
GET /issues/507f1f77bcf86cd799439012
Authorization: Bearer <your_token>
```

### Update Issue Status
```bash
PATCH /issues/507f1f77bcf86cd799439012/status
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "status": "in_progress"
}
```

Valid statuses: `reported`, `assigned`, `in_progress`, `resolved`, `closed`

### Assign Issue (Management/Caretaker only)
```bash
POST /issues/507f1f77bcf86cd799439012/assign
Authorization: Bearer <management_token>
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439013"
}
```

### Add Remark (Management/Caretaker only)
```bash
POST /issues/507f1f77bcf86cd799439012/remarks
Authorization: Bearer <management_token>
Content-Type: application/json

{
  "text": "Maintenance team will visit tomorrow at 2 PM"
}
```

### Add Comment (Public issues)
```bash
POST /issues/507f1f77bcf86cd799439012/comments
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "text": "I'm facing the same issue in my room"
}
```

### Add Reaction
```bash
POST /issues/507f1f77bcf86cd799439012/reactions
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "emoji": "👍"
}
```

Valid emojis: `👍`, `❤️`, `😂`, `😮`, `😢`, `🔥`

---

## 3. Announcement Endpoints

### Create Announcement (Management only)
```bash
POST /announcements
Authorization: Bearer <management_token>
Content-Type: application/json

{
  "title": "Pest Control Drive",
  "content": "Pest control drive scheduled on Friday 2024-02-09 at 2:00 PM. Please keep your room open.",
  "type": "pest_control",
  "targetHostels": ["507f1f77bcf86cd799439010"],
  "targetBlocks": ["Block 1", "Block 2"],
  "targetRoles": ["student", "management"],
  "startDate": "2024-02-09",
  "endDate": "2024-02-09"
}
```

Types: `cleaning`, `pest_control`, `maintenance`, `downtime`, `general`

### Get Announcements
```bash
GET /announcements
Authorization: Bearer <your_token>

# With filters:
GET /announcements?type=pest_control&hostel=507f1f77bcf86cd799439010
```

### Update Announcement (Management only)
```bash
PATCH /announcements/507f1f77bcf86cd799439014
Authorization: Bearer <management_token>
Content-Type: application/json

{
  "title": "Pest Control Drive - Rescheduled",
  "content": "Rescheduled to Saturday 2024-02-10 at 3:00 PM"
}
```

### Delete Announcement (Management only)
```bash
DELETE /announcements/507f1f77bcf86cd799439014
Authorization: Bearer <management_token>
```

---

## 4. Lost & Found Endpoints

### Report Item
```bash
POST /lostfound
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "itemName": "Blue Backpack",
  "description": "Blue Adidas backpack with laptop",
  "category": "accessories",
  "type": "lost",
  "location": "Near hostel gate",
  "date": "2024-02-01",
  "images": []
}
```

Categories: `documents`, `electronics`, `clothing`, `accessories`, `other`
Types: `lost`, `found`

### Get Items
```bash
GET /lostfound
Authorization: Bearer <your_token>

# With filters:
GET /lostfound?type=lost&status=open&category=accessories
```

### Claim Item
```bash
POST /lostfound/507f1f77bcf86cd799439015/claim
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "reason": "This is my backpack. It has my name inside."
}
```

### Approve Claim (Management only)
```bash
POST /lostfound/507f1f77bcf86cd799439015/approve-claim
Authorization: Bearer <management_token>
Content-Type: application/json

{
  "claimId": "507f1f77bcf86cd799439016"
}
```

### Delete Item
```bash
DELETE /lostfound/507f1f77bcf86cd799439015
Authorization: Bearer <your_token>
```

---

## 5. Analytics Endpoints

### Get Analytics (Management only)
```bash
GET /analytics
Authorization: Bearer <management_token>
```

**Response**:
```json
{
  "totalIssues": 45,
  "categoryStats": {
    "plumbing": 12,
    "electrical": 8,
    "cleanliness": 15,
    "internet": 5,
    "furniture": 3,
    "maintenance": 2
  },
  "statusStats": {
    "reported": 8,
    "assigned": 5,
    "in_progress": 12,
    "resolved": 15,
    "closed": 5
  },
  "priorityStats": {
    "low": 5,
    "medium": 20,
    "high": 15,
    "emergency": 5
  },
  "resolvedCount": 15,
  "pendingCount": 25,
  "avgResolutionTimeHours": 48.5
}
```

### Get Dashboard Metrics (Management only)
```bash
GET /dashboard
Authorization: Bearer <management_token>
```

**Response**:
```json
{
  "totalIssues": 45,
  "openIssues": 25,
  "resolvedIssues": 15,
  "closedIssues": 5,
  "blockStats": {
    "Block 1": 12,
    "Block 2": 15,
    "Block 3": 10,
    "Common Area": 8
  },
  "recentIssues": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Leaking tap",
      "status": "in_progress",
      "priority": "high",
      "reporter": {...}
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Name, email, and password are required"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized"
}
```

### 404 Not Found
```json
{
  "message": "Issue not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal Server Error",
  "error": "Error details..."
}
```

---

## Sample Test Workflow

### 1. Register as Student
```
POST /auth/register
Email: student1@example.com
Password: password123
Role: student
Hostel: Hostel A
Block: Block 1
Room: 101
```

Save the returned token as `$STUDENT_TOKEN`

### 2. Register as Management
```
POST /auth/register
Email: management1@example.com
Password: password123
Role: management
```

Save the returned token as `$MANAGEMENT_TOKEN`

### 3. Create an Issue
```
POST /issues
Token: $STUDENT_TOKEN
Title: "Room is too hot"
Category: "maintenance"
Priority: "high"
```

Save the returned issue ID as `$ISSUE_ID`

### 4. View Issue
```
GET /issues/$ISSUE_ID
Token: $STUDENT_TOKEN
```

### 5. Assign Issue (Management)
```
POST /issues/$ISSUE_ID/assign
Token: $MANAGEMENT_TOKEN
UserId: (use any valid user ID)
```

### 6. Add Comment
```
POST /issues/$ISSUE_ID/comments
Token: $STUDENT_TOKEN
Text: "This is urgent"
```

### 7. Update Status
```
PATCH /issues/$ISSUE_ID/status
Token: $MANAGEMENT_TOKEN
Status: "in_progress"
```

### 8. View Analytics
```
GET /dashboard
Token: $MANAGEMENT_TOKEN
```

---

## Using cURL Examples

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "password":"password123",
    "role":"student"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"password123"
  }'
```

### Create Issue
```bash
curl -X POST http://localhost:5000/api/issues \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title":"Test Issue",
    "description":"Test description",
    "category":"maintenance",
    "priority":"high"
  }'
```

### Get Issues
```bash
curl -X GET http://localhost:5000/api/issues \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Tips for Testing

1. **Keep Token Handy**: Save tokens after login for subsequent requests
2. **Use Postman Collections**: Import the endpoints into Postman for easier testing
3. **Test All Roles**: Register different role accounts to test permissions
4. **Check Error Messages**: Errors provide hints about what's wrong
5. **Verify Database**: Use MongoDB Compass to verify data creation
6. **Check Timestamps**: Verify createdAt and updatedAt fields
7. **Test Filtering**: Try different filter combinations

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Token expired | Register/Login again |
| Invalid token | Check token format: `Bearer <token>` |
| Not authorized | Verify your role has permission |
| Resource not found | Check if ID is correct |
| MongoDB connection error | Ensure MongoDB is running |
| Port 5000 in use | Change port in .env or kill process |

---

For more details, refer to README.md and API documentation in the main codebase.
