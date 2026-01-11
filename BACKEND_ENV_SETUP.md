# 🔧 Backend .env File Setup

## ✅ What's Already Configured

- ✅ **Roboflow API Key:** `xEV8Rsd1HyUyd6dUsq4k` (already set)
- ✅ **Roboflow Workflow URL:** `detect-and-classify-2` (already set)
- ✅ **Gemini API Key:** `AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo` (already set)

## 📝 Create Your `.env` File

Create a file named `.env` in the `backend/` folder with this content:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string_here
JWT_SECRET=your_jwt_secret_key_here_min_32_characters

# Roboflow Workflow API (Already configured!)
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2

# Gemini API (Already configured!)
GEMINI_API_KEY=AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo
```

## 🔑 Generate JWT Secret

Run this command to generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and replace `your_jwt_secret_key_here_min_32_characters` in the `.env` file.

## 📋 How to Share Your MongoDB Connection String

### Option 1: Paste It Here
Just paste your MongoDB connection string in the chat, and I'll help you format it correctly.

**Example format:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cow-ai?retryWrites=true&w=majority
```

### Option 2: Follow MongoDB Setup Guide
See `MONGODB_SETUP.md` for detailed step-by-step instructions.

### Quick MongoDB Setup:
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account → Create free cluster (M0)
3. Database Access → Add user (username + password)
4. Network Access → Add IP (use `0.0.0.0/0` for development)
5. Database → Connect → "Connect your application"
6. Copy connection string
7. Replace `<username>` and `<password>` with your actual credentials
8. Add database name: `/cow-ai` before the `?`

---

## ✅ Final Checklist

Your `.env` file should have:
- [x] `PORT=5000`
- [x] `MONGODB_URI=` (your connection string)
- [x] `JWT_SECRET=` (32+ character random string)
- [x] `ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k` ✅
- [x] `ROBOFLOW_WORKFLOW_URL=` ✅
- [x] `GEMINI_API_KEY=AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo` ✅

---

## 🚀 After Setup

Once your `.env` file is ready:

```bash
cd backend
npm install
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

---

**Just paste your MongoDB connection string here when ready!** 🎯

