# React + Node.js + JSON Products Demo

## Project structure

- frontend: React (Vite)
- backend: Node.js (Express)
- backend/data/products.json: JSON database
- backend/public/images: static product images

## Run backend

```bash
cd backend
npm install
npm run dev
```

Backend default URL: http://localhost:4000

## Run frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend default URL: http://localhost:5173

## API

- GET /api/products
- GET /api/health
- Static images: /images/<filename>

Example image URL:

- http://localhost:4000/images/arabica-dalat.jpg

## Product JSON format

File: backend/data/products.json

```json
[
  {
    "id": 1,
    "name": "Tên sản phẩm",
    "price": 145000,
    "description": "Mô tả ngắn",
    "image": "ten-anh.jpg"
  }
]
```

## Notes

- Put real image files in backend/public/images.
- Make sure field `image` in products.json matches actual filenames.
- Frontend reads API base URL from VITE_API_BASE_URL (see frontend/.env.example).
