# Enterprise Dashboard Backend

Backend server for the Enterprise Dashboard application.

## Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```
PORT=3001
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

## Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Auth
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user
- POST `/api/auth/refresh` - Refresh access token
- POST `/api/auth/logout` - Logout user
- GET `/api/auth/me` - Get current user info

### Dashboard
- GET `/api/dashboard/stats` - Get dashboard statistics
- GET `/api/dashboard/charts?period=7d` - Get chart data
- GET `/api/dashboard/activity` - Get recent activity
- GET `/api/dashboard/reports` - Get reports

### Notifications
- GET `/api/notifications` - Get user notifications
- POST `/api/notifications/:id/read` - Mark notification as read
- POST `/api/notifications/read-all` - Mark all notifications as read
- DELETE `/api/notifications/:id` - Delete notification

## WebSocket

The server supports WebSocket connections for real-time notifications on port 3001.

## Note

This backend uses in-memory storage for demonstration purposes. In production, you should integrate a proper database (PostgreSQL, MongoDB, etc.).
