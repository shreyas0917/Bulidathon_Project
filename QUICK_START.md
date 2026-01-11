# 🚀 Quick Start Guide

## ✅ API Keys - Already Configured!

Your API keys have been integrated:
- ✅ **Roboflow API Key:** `xEV8Rsd1HyUyd6dUsq4k`
- ✅ **Roboflow Workflow:** `detect-and-classify-2`
- ✅ **Gemini API Key:** `AIzaSyCioaatRHCMtkkE-wX02c786oRfhEK0_gY`

## 📋 Setup Steps (5 minutes)

### Step 1: Install Dependencies
```bash
npm run install:all
```

### Step 2: Set Up MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account → Create cluster
3. Get connection string
4. Replace `<password>` with your password

### Step 3: Create Backend `.env` File

Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=generate_with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Already configured - no changes needed!
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2
GEMINI_API_KEY=AIzaSyCioaatRHCMtkkE-wX02c786oRfhEK0_gY
```

### Step 4: Create Frontend `.env` File

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Run the App

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 6: Access the App
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend: http://localhost:5000

---

## 🎯 What to Do Next

1. **Sign Up** - Create an account
2. **Upload Image** - Go to Scan page, upload a cow image
3. **Analyze** - Click "Analyze Image"
4. **View Results** - See breed, disease, and risk assessment
5. **Chat with AI** - Ask questions about treatment and care

---

## 🐛 Troubleshooting

### MongoDB Connection Failed?
- Check connection string has correct password
- Whitelist IP: `0.0.0.0/0` in MongoDB Atlas Network Access

### API Not Working?
- Check backend console for error messages
- Verify API keys in `.env` file
- Try alternative workflow: `detect-and-classify-3` or `detect-and-classify-4`

### Port Already in Use?
- Change `PORT=5000` to another port in `backend/.env`
- Update `VITE_API_URL` in `frontend/.env` accordingly

---

## 📚 More Documentation

- `INTEGRATION_COMPLETE.md` - API integration details
- `API_KEYS_REQUIRED.md` - Complete API setup guide
- `SETUP.md` - Detailed installation guide
- `DEPLOYMENT.md` - Production deployment

---

**You're ready to go! 🎉**



