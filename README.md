# Recipes MERN App

A complete MERN implementation that loads `US_recipes.json` into MongoDB and exposes a searchable, paginated UI.

## Stack
- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env   # edit if needed
# Start MongoDB locally or with Docker:
# docker run -d --name recipes-mongo -p 27017:27017 mongo:7

# Seed data from ../US_recipes.json
npm run seed

# Run the API
npm run dev
```
API endpoints:
- `GET /api/recipes?page=1&limit=15`
- `GET /api/recipes/search?title=pie&cuisine=Southern%20Recipes&rating=>=4.5&total_time=<=30&calories=<=400`

### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev
```
The UI opens at `http://localhost:5173` and points to `http://localhost:4000` by default.

## Notes
- Numeric filters accept operators: `<=`, `>=`, `<`, `>`, `=` (e.g. `rating=>=4.5`, `total_time=<=30`, `calories=<=400`).
- Clicking a row opens a detail drawer with description, total/cook/prep times, and nutrition facts.
- Sort order defaults to highest rating first.
