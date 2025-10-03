# Film Finder 🍿

A modern, responsive web application for discovering movies by genre using The Movie Database (TMDb) API.

## Project Structure

```
film-finder/
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/    # API route handlers
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Custom middleware
│   │   ├── routes/         # API routes
│   │   ├── config/         # Configuration files
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── .env.example
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   ├── styles/        # CSS/SCSS files
│   │   └── assets/         # Images, icons, etc.
│   ├── public/
│   ├── package.json
│   └── .env.example
├── shared/                 # Shared types and utilities
└── docs/                   # Documentation
```

## Tech Stack

- **Frontend**: React 18, Tailwind CSS
- **Backend**: Node.js, Express
- **API**: The Movie Database (TMDb)
- **Database**: (Optional) MongoDB/PostgreSQL for user preferences

## Getting Started

1. Clone the repository
2. Install dependencies for both frontend and backend
3. Set up environment variables
4. Run the development servers

## Features

- 🎬 Browse movies by genre
- 🎲 Get random movie recommendations
- ❤️ Like/Dislike movies
- 📱 Responsive design
- 🔍 Search functionality
- 📊 Movie details and ratings

