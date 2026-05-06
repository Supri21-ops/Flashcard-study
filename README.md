# Flashcard Study Web App

A production-ready full-stack flashcard app with JWT authentication, deck and card CRUD, study mode, search, and progress tracking.

## Folder Structure

```text
flashcard-study-app/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
    .env.example
    package.json
  frontend/
    src/
      components/
      lib/
      App.jsx
      main.jsx
      styles.css
    .env.example
    index.html
    package.json
  package.json
  README.md
```

## Tech Stack

- Frontend: React, Vite, CSS, fetch API
- Backend: Node.js, Express, JWT, bcrypt, express-validator
- Database: MongoDB with Mongoose

## Local Setup

1. Install dependencies:

```bash
npm install
npm run install:all
```

2. Create backend environment file:

```bash
cp backend/.env.example backend/.env
```

Set `MONGO_URI` to a MongoDB Atlas or local MongoDB connection string and use a long random `JWT_SECRET`.

3. Create frontend environment file:

```bash
cp frontend/.env.example frontend/.env
```

4. Run both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend API: `http://localhost:5000/api`

## API Overview

Authentication:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

Decks:

- `GET /api/decks?search=query`
- `POST /api/decks`
- `GET /api/decks/:id`
- `PUT /api/decks/:id`
- `DELETE /api/decks/:id`

Flashcards:

- `POST /api/decks/:deckId/flashcards`
- `PUT /api/decks/:deckId/flashcards/:cardId`
- `DELETE /api/decks/:deckId/flashcards/:cardId`

Progress:

- `PUT /api/progress`

All deck, flashcard, and progress routes require an `Authorization: Bearer <token>` header.

## Deployment

### Database

Create a MongoDB Atlas cluster and copy the connection string. Add your production database name to the URI, for example:

```text
mongodb+srv://user:password@cluster.mongodb.net/flashcards
```

### Backend on Render

1. Push this repository to GitHub.
2. Create a new Render Web Service.
3. Use `backend` as the root directory.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `CLIENT_URL` with your frontend production URL

### Frontend on Vercel

1. Import the GitHub repository into Vercel.
2. Set the root directory to `frontend`.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add `VITE_API_URL` using your Render backend URL, for example:

```text
https://your-api.onrender.com/api
```

After deployment, update Render's `CLIENT_URL` to the final Vercel URL and redeploy the backend.

## Production Notes

- Keep `.env` files out of Git.
- Use HTTPS URLs for production services.
- Rotate `JWT_SECRET` if it is exposed.
- For larger teams, add automated tests, request logging retention, and centralized monitoring.
