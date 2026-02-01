# Research Paper Reading Tracker

A full-stack web application for tracking and analyzing research paper reading progress.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS, ShadCN UI, Recharts, TanStack Query
- **Backend**: Node.js, Express, TypeScript, MongoDB (Mongoose)
- **Database**: MongoDB Atlas

## Project Structure

```
research-paper-tracker/
├── backend/               # Express API
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Database connection
│   │   ├── app.ts         # Express app setup
│   │   └── server.ts      # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/              # Next.js app
│   ├── app/               # Next.js app router pages
│   ├── components/        # React components
│   │   ├── analytics/     # Analytics dashboard components
│   │   ├── papers/        # Paper management components
│   │   └── ui/            # ShadCN UI components
│   ├── lib/               # Utilities and API client
│   ├── types/             # TypeScript types
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
└── README.md
```

## Prerequisites

- Node.js 18+ 
- MongoDB Atlas account (or local MongoDB instance)
- npm or yarn

## Setup Instructions

### 1. Extract the ZIP file

```bash
unzip research-paper-tracker.zip
cd research-paper-tracker
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env and add your MongoDB Atlas connection string
npm install
npm run dev
```

Backend will run on http://localhost:5000

### 3. Frontend Setup (New Terminal)

```bash
cd frontend
cp .env.example .env.local
# Edit .env.local if your backend runs on different port
npm install
npm run dev
```

Frontend will run on http://localhost:3000

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/research-papers?retryWrites=true&w=majority
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Features

### 1. Paper Management
- Add new research papers with comprehensive metadata
- View all papers in a responsive grid layout
- Multi-select filtering by:
  - Reading Stage (Abstract Read → Notes Completed)
  - Research Domain (Computer Science, Biology, etc.)
  - Impact Score (High, Medium, Low, Unknown)
  - Date Added (This Week, Month, Last 3 Months, All Time)

### 2. Reading Analytics
- **Summary Metrics**: Total papers, completion rate, average citations
- **Funnel Chart**: Visualize papers by reading stage
- **Scatter Plot**: Citation count vs timeline, color-coded by impact
- **Stacked Bar Chart**: Domain distribution broken down by reading stage

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/papers` | Create new paper |
| GET | `/api/papers` | Get papers with filters |
| GET | `/api/analytics/summary` | Summary statistics |
| GET | `/api/analytics/funnel` | Funnel chart data |
| GET | `/api/analytics/scatter` | Scatter plot data |
| GET | `/api/analytics/stacked` | Stacked bar data |

## Data Model

**Paper**
- `paperTitle` (String, required)
- `firstAuthorName` (String, required)
- `researchDomain` (Enum: Computer Science, Biology, Physics, Chemistry, Mathematics, Social Sciences)
- `readingStage` (Enum: Abstract Read, Introduction Done, Methodology Done, Results Analyzed, Fully Read, Notes Completed)
- `citationCount` (Number, default: 0)
- `impactScore` (Enum: High Impact, Medium Impact, Low Impact, Unknown)
- `dateAdded` (Date, default: now)

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses ts-node-dev for hot reload
```

### Frontend Development  
```bash
cd frontend
npm run dev  # Next.js dev server with hot reload
```

## Building for Production

### Backend
```bash
cd backend
npm run build  # Compiles TypeScript to dist/
npm start      # Runs compiled JavaScript
```

### Frontend
```bash
cd frontend
npm run build  # Creates optimized production build
```

## Troubleshooting

1. **MongoDB Connection Issues**: Ensure your IP is whitelisted in MongoDB Atlas and the connection string is correct
2. **CORS Errors**: Check that the frontend URL is allowed in the backend CORS configuration
3. **Port Conflicts**: Ensure ports 3000 (frontend) and 5000 (backend) are available

## License

MIT
