# Recipes MERN Backend (Node + Express + MongoDB)

## Setup

1) Install dependencies
```bash
cd backend
npm install
cp .env.example .env
# edit .env if your MongoDB isn't localhost
```

2) Start MongoDB (local or Docker)
```bash
# Local (if you have MongoDB installed)
# mongod --dbpath <your_db_path>

# Or Docker:
docker run -d --name recipes-mongo -p 27017:27017 mongo:7
```

3) Seed the database from `US_recipes.json`
```bash
npm run seed
```

4) Run the API
```bash
npm run dev   # or: npm start
```

### API
- `GET /api/recipes?page=1&limit=15`
- `GET /api/recipes/search?title=pasta&cuisine=Italian&rating=>=4.5&total_time=<=30&calories=<=400&page=1&limit=20`
