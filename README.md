# ARQube Backend

Scalable SaaS backend for WebAR QR platform allowing users to upload 3D models and generate public AR URLs with QR codes.

## Tech Stack
- Node.js & Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Multer (File Handling)
- Cloudinary (Cloud Storage for 3D Models & QR Codes)
- QRCode Generation

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- MongoDB installed or Atlas connection URI
- Cloudinary Account (for storing 3D models and QR code images)

### 2. Installation
```bash
git clone <repository_url>
cd ARQube
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env` and fill in the details:
```bash
cp .env.example .env
```

Variables needed:
- `PORT` (default 5000)
- `NODE_ENV` (development/production)
- `MONGO_URI` (your MongoDB connection string)
- `JWT_SECRET` (your secret string for JWT signing)
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `FRONTEND_URL` (Base URL for generating public QR code links)

### 4. Running the App
**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

## API Endpoints

### Authentication `/api/auth`
- `POST /register` - Register a new user
- `POST /login` - Authenticate user & get token
- `GET /me` - Get current logged-in user (Private)

### Models `/api/models` (Private)
- `POST /` - Upload `glb` and `usdz` to create a new model & QR code
- `GET /` - Get all models for the logged-in user
- `DELETE /:id` - Delete a specific model

### Public AR `/api/public/ar`
- `GET /:slug` - Retrieve model URLs by unique slug without authentication (Public)

## Future Additions
- To prepare for Stripe, a billing/payment controller could be added via `controllers/billingController.js` and `routes/billingRoutes.js`.
