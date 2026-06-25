# AI Amazon Product Finder

A demo web app: React frontend + Node/Express backend.

## Important
This demo uses mock Amazon products by default. For production, use Amazon's official Creators API / Product Advertising API. Do not scrape Amazon pages directly.

## Run

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL, usually http://localhost:5173

## Flow
1. User writes a product description.
2. Backend validates the category.
3. Backend converts the description into Amazon search keywords.
4. Backend searches Amazon products. Mock mode is enabled by default.
5. Backend ranks products and returns the best match.

## Where to add real Amazon API
Edit:
`backend/src/services/amazonService.js`

Replace the TODO with an official Creators API / PA API call using your Amazon Associates credentials.
