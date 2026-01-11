# 🐄 Cow AI Platform - Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works)
- Roboflow account (free tier works)
- Google Gemini API key (free tier available)

## Installation Steps

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Set Up Environment Variables

#### Backend Environment Variables

Create `backend/.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key_here_min_32_chars
ROBOFLOW_API_KEY=your_roboflow_api_key_here
ROBOFLOW_BREED_MODEL_ID=your_breed_model_id
ROBOFLOW_DISEASE_MODEL_ID=your_disease_model_id
GEMINI_API_KEY=your_gemini_api_key_here
```

#### Frontend Environment Variables

Create `frontend/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the Application

#### Terminal 1 - Backend Server
```bash
cd backend
npm run dev
```

#### Terminal 2 - Frontend Development Server
```bash
cd frontend
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Building for Production

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`

### Backend
```bash
cd backend
npm start
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure your MongoDB Atlas IP whitelist includes `0.0.0.0/0` (for development)
- Check that your connection string includes the database name
- Verify your MongoDB username and password are correct

### Roboflow API Issues
- Ensure your API key is valid
- Check that model IDs are correct
- Verify you have API credits/quota available

### Gemini API Issues
- Check your API key is valid
- Ensure you have quota available (free tier has limits)
- Verify the API key has proper permissions

## Project Structure

```
cow-ai-platform/
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   ├── i18n/
│   │   └── utils/
│   └── package.json
├── backend/           # Node.js + Express API
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   └── server.js
└── package.json
```

## Features

✅ User Authentication (JWT)
✅ Image Upload & Analysis
✅ Breed Identification
✅ Disease Detection (FMD/LSD)
✅ Risk Assessment
✅ AI Chatbot (Gemini)
✅ Multi-language Support (EN/HI/MR)
✅ Scan History
✅ Responsive Design



