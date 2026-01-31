# Smart Hostel Issue Tracking System

A comprehensive full-stack web platform for hostel authorities and students to efficiently report, track, and resolve hostel-related issues.

## Features

### Core Functionality

- **Authentication & Role-Based Access Control**
  - Secure JWT-based authentication
  - Role-based access: Student, Management, Caretaker, Admin
  - Protected routes and API endpoints

- **Issue Reporting System**
  - Report issues with category, priority, and description
  - Optional media uploads
  - Visibility control (Public/Private)
  - Automatic hostel/block/room tagging

- **Issue Status Workflow**
  - Lifecycle: Reported → Assigned → In Progress → Resolved → Closed
  - Assignment to caretakers/maintenance teams
  - Timestamp tracking for all status changes

- **Hostel Announcements**
  - Targeted announcements by hostel, block, and role
  - Types: Cleaning, Pest Control, Maintenance, Downtime, General
  - Date range support

- **Lost & Found Module**
  - Report lost or found items
  - Category support (Documents, Electronics, Clothing, etc.)
  - Claim workflow with admin moderation
  - Status tracking

- **Analytics Dashboard**
  - Issue statistics and metrics
  - Block-wise issue distribution
  - Status distribution charts
  - Recent issues tracking

- **Community Interaction**
  - Comments on public issues
  - Reactions/emoji support
  - Threaded discussions

## Project Structure

```
smart-hostel-issue-tracker/
├── frontend/                 # Next.js frontend
│   ├── pages/               # Next.js pages
│   ├── components/          # React components
│   ├── context/             # Auth context
│   ├── styles/              # CSS/Tailwind
│   ├── utils/               # API clients, utilities
│   └── package.json
├── backend/                 # Express.js API
│   ├── routes/              # API routes
│   ├── controllers/         # Route handlers
│   ├── models/              # MongoDB schemas
│   ├── middleware/          # Auth, error handling
│   ├── config/              # Database, JWT config
│   ├── server.js            # Entry point
│   └── package.json
└── README.md
```

## Technology Stack

### Frontend
- Next.js 14
- React 18
- Tailwind CSS
- Axios
- Zustand (State Management)
- React Hook Form
- Recharts (Analytics)
- React Hot Toast (Notifications)

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- Bcryptjs (Password Hashing)
- CORS & Multer
- Express Validator

## Getting Started

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables:
```
MONGODB_URI=mongodb://localhost:27017/smart-hostel
PORT=5000
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

4. Configure environment variables:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

5. Start the frontend development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Issue Endpoints

- `POST /api/issues` - Create new issue (Protected)
- `GET /api/issues` - Get issues (Protected)
- `GET /api/issues/:id` - Get issue details (Protected)
- `PATCH /api/issues/:id/status` - Update issue status (Protected)
- `POST /api/issues/:id/assign` - Assign issue (Protected)
- `POST /api/issues/:id/remarks` - Add remark (Protected, Management only)
- `POST /api/issues/:id/comments` - Add comment (Protected)
- `POST /api/issues/:id/reactions` - Add reaction (Protected)

### Announcement Endpoints

- `POST /api/announcements` - Create announcement (Protected, Management only)
- `GET /api/announcements` - Get announcements (Protected)
- `PATCH /api/announcements/:id` - Update announcement (Protected, Management only)
- `DELETE /api/announcements/:id` - Delete announcement (Protected, Management only)

### Lost & Found Endpoints

- `POST /api/lostfound` - Report item (Protected)
- `GET /api/lostfound` - Get items (Protected)
- `POST /api/lostfound/:id/claim` - Claim item (Protected)
- `POST /api/lostfound/:id/approve-claim` - Approve claim (Protected, Management only)
- `DELETE /api/lostfound/:id` - Delete item (Protected)

### Analytics Endpoints

- `GET /api/analytics` - Get analytics (Protected, Management only)
- `GET /api/dashboard` - Get dashboard metrics (Protected, Management only)

## Database Schema

### User Model
- name, email, password (hashed)
- role: student | management | caretaker | admin
- hostel, block, room
- avatar, phone
- isActive, timestamps

### Issue Model
- title, description
- category: plumbing | electrical | cleanliness | internet | furniture | maintenance | other
- priority: low | medium | high | emergency
- status: reported | assigned | in_progress | resolved | closed
- visibility: public | private
- reporter, hostel, block, room
- assignedTo, media
- remarks, comments, reactions
- mergedIssues, duplicateOf
- timestamps

### Announcement Model
- title, content, image
- type: cleaning | pest_control | maintenance | downtime | general
- targetHostels, targetBlocks, targetRoles
- createdBy, startDate, endDate
- isActive

### LostFound Model
- itemName, description, category
- type: lost | found
- status: open | claimed | closed
- location, date, images
- reportedBy, hostel, block
- claims, claimedBy, claimedAt

## Usage Examples

### Register a New User
```javascript
POST /api/auth/register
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

### Report an Issue
```javascript
POST /api/issues
Headers: Authorization: Bearer <token>
{
  "title": "Leaking tap in bathroom",
  "description": "The tap in bathroom 101 is continuously leaking",
  "category": "plumbing",
  "priority": "high",
  "visibility": "private",
  "block": "Block 1",
  "room": "101"
}
```

### Create an Announcement
```javascript
POST /api/announcements
Headers: Authorization: Bearer <token>
{
  "title": "Pest Control Drive",
  "content": "Pest control drive scheduled for Friday 2 PM",
  "type": "pest_control",
  "targetHostels": ["hostel_id"],
  "startDate": "2024-02-02",
  "endDate": "2024-02-02"
}
```

## Role Permissions

### Student
- Report issues (private by default)
- View own issues and public issues
- Add comments on public issues
- Report lost/found items
- View announcements

### Caretaker
- View all issues in assigned hostel
- Assign issues
- Add remarks to issues
- Update issue status
- View announcements

### Management
- Full system access
- Create announcements
- View analytics dashboard
- Moderate lost & found claims
- Manage all issues

### Admin
- Full system access with override capabilities

## Features Implemented

✅ Complete authentication system with JWT
✅ Issue reporting and tracking
✅ Status workflow management
✅ Hostel announcements system
✅ Lost & found module
✅ Analytics dashboard
✅ Role-based access control
✅ Community comments and reactions
✅ Responsive UI with Tailwind CSS
✅ Error handling and validation

## Planned Enhancements

- File upload to cloud storage (Cloudinary)
- Email notifications
- Real-time updates with WebSockets
- Advanced search and filtering
- Issue merge/duplicate management
- User notifications system
- Mobile app (React Native)
- Integration with payment for hostel fees
- Maintenance scheduling

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/smart-hostel
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
CLOUDINARY_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Error Handling

- 400: Bad Request - Invalid input data
- 401: Unauthorized - Missing or invalid token
- 403: Forbidden - Insufficient permissions
- 404: Not Found - Resource not found
- 500: Internal Server Error - Server-side error

## Security Considerations

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- CORS enabled for frontend requests
- Input validation on all endpoints
- Role-based authorization checks
- Protected API routes

## Testing

Coming soon: Unit tests and integration tests

## Deployment

### Frontend Deployment (Vercel)
```bash
cd frontend
npm run build
vercel deploy
```

### Backend Deployment (Heroku/Railway)
```bash
cd backend
# Configure environment variables
git push heroku main
```

## Support & Contribution

For issues, feature requests, or contributions, please open an issue or submit a pull request.

## License

MIT License - feel free to use this project for educational and commercial purposes.

## Contact

For more information, please contact the development team.

---

**Version:** 1.0.0  
**Last Updated:** January 2026
