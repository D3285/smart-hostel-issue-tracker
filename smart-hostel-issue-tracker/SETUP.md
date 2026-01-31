# Smart Hostel - Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

Server runs on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

App runs on `http://localhost:3000`

### 3. Default Test Credentials

#### Student Account
- Email: `student@example.com`
- Password: `password123`

#### Management Account
- Email: `management@example.com`
- Password: `password123`

## Database Setup

### MongoDB Local Installation

1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install and run MongoDB
3. Default connection: `mongodb://localhost:27017`

### Using MongoDB Atlas

1. Create an account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## Project Structure Explanation

### Backend Folders

- **routes/** - API endpoint definitions
- **controllers/** - Business logic for each route
- **models/** - MongoDB schema definitions
- **middleware/** - Auth, error handling, validation
- **config/** - Database and JWT configuration

### Frontend Folders

- **pages/** - Next.js page components
- **components/** - Reusable React components
- **context/** - Authentication context
- **utils/** - API client and helpers
- **styles/** - Tailwind CSS configuration

## Common Commands

### Backend
```bash
npm run dev       # Start development server with hot reload
npm start         # Start production server
npm test          # Run tests
```

### Frontend
```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run lint      # Run ESLint
npm start         # Start production server
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify MONGODB_URI is correct

### Port Already in Use
```bash
# Backend (change PORT in .env)
# Frontend (use: npm run dev -- -p 3001)
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### CORS Error
- Ensure backend is running on port 5000
- Check NEXT_PUBLIC_API_URL in frontend `.env.local`

## Next Steps

1. Create sample hostels and users
2. Test issue creation and tracking
3. Explore analytics dashboard
4. Set up proper environment variables for production
5. Configure cloud storage for media uploads

## Support

For issues or questions, refer to the main README.md or create an issue on GitHub.
