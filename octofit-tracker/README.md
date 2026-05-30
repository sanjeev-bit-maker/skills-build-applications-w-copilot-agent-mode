# OctoFit Tracker - Modern Multi-Tier Application

A full-stack fitness tracking application built with React 19, Express, Node.js, TypeScript, and MongoDB.

## Project Structure

```
octofit-tracker/
├── frontend/          # React 19 + Vite application
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── ...
├── backend/           # Express + TypeScript + Node.js API
│   ├── src/
│   │   └── server.ts  # Main server entry point
│   ├── dist/          # Compiled JavaScript (generated)
│   ├── package.json
│   ├── tsconfig.json
│   └── .gitignore
└── README.md          # This file
```

## Technology Stack

### Frontend
- **React 19** - Modern UI framework
- **Vite 8.0** - Lightning-fast build tool
- **Port:** 5173

### Backend
- **Node.js** - JavaScript runtime
- **Express 5.2** - Web framework
- **TypeScript 6.0** - Type-safe JavaScript
- **Mongoose 9.6** - MongoDB ODM
- **Port:** 8000

### Database
- **MongoDB** - NoSQL database
- **Port:** 27017

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v11 or higher)
- MongoDB (running on localhost:27017)

### Installation

#### Frontend Setup
```bash
cd octofit-tracker/frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:5173`

#### Backend Setup
```bash
cd octofit-tracker/backend
npm install
npm run dev
```
The backend API will be available at `http://localhost:8000`

### Available Scripts

#### Backend
- `npm run dev` - Start development server with hot reload (ts-node + nodemon)
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled JavaScript server

#### Frontend
- `npm run dev` - Start development server (Vite)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Endpoints

### Health Check
- `GET /api/health` - Check if the API is running
  ```json
  {
    "status": "OK",
    "message": "OctoFit Tracker API is running",
    "timestamp": "2026-05-30T..."
  }
  ```

## MongoDB Connection

The backend automatically connects to MongoDB at:
```
mongodb://localhost:27017/octofit-tracker
```

If MongoDB is not running, the server will still start but will log a connection error.

## Development Workflow

1. **Frontend Development:**
   - Changes in `frontend/src` are hot-reloaded by Vite
   - API calls to `/api/*` are proxied to `http://localhost:8000`

2. **Backend Development:**
   - Changes in `backend/src` are automatically recompiled and restarted by nodemon
   - TypeScript provides type safety and IDE assistance

3. **Database Development:**
   - MongoDB models and schemas should be created in `backend/src/models/`
   - Use Mongoose for schema validation and ORM functionality

## Environment Configuration

Create a `.env` file in the backend directory for environment-specific configuration:
```
MONGODB_URI=mongodb://localhost:27017/octofit-tracker
PORT=8000
NODE_ENV=development
```

## Building for Production

### Frontend
```bash
cd octofit-tracker/frontend
npm run build
```
Output: `frontend/dist/`

### Backend
```bash
cd octofit-tracker/backend
npm run build
npm start
```
Output: `backend/dist/`

## Notes

- The frontend is configured with a proxy to the backend API on port 8000
- All backend routes should be prefixed with `/api`
- TypeScript strict mode is enabled for type safety
- MongoDB connection errors are logged but don't prevent server startup

## Next Steps

1. Create Mongoose schemas for data models
2. Implement REST API endpoints
3. Add authentication and authorization
4. Build React components and pages
5. Connect frontend to backend API
