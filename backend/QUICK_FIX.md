# 🚨 Quick Fix: Create .env File

## The Error
```
MongooseError: The `uri` parameter to `openUri()` must be a string, got "undefined"
```

This means the `.env` file is missing or `MONGODB_URI` is not set.

## ✅ Solution

### Step 1: Create `.env` File

Create a file named `.env` (not `.env.txt` or anything else) in the `backend/` folder.

### Step 2: Copy This Content

```env
PORT=5000
MONGODB_URI=mongodb+srv://Shreyas:MyPassword123@cluster0.bmhgexh.mongodb.net/cow-ai?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_min_32_characters

# Roboflow Workflow API
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2

# Gemini API
GEMINI_API_KEY=AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo
```

### Step 3: Generate JWT Secret

Run this command:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and replace `your_jwt_secret_key_here_min_32_characters` in the `.env` file.

### Step 4: Restart Server

```bash
npm run dev
```

---

## 📍 File Location

Make sure the `.env` file is in:
```
backend/
  ├── .env          ← HERE!
  ├── server.js
  ├── package.json
  └── ...
```

**NOT in:**
- `backend/.env.txt` ❌
- `backend/env.txt` ❌
- Root folder ❌

---

## ✅ Verification

After creating `.env`, restart the server. You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

If you still see errors, check:
1. File is named exactly `.env` (no extension)
2. File is in `backend/` folder
3. `MONGODB_URI` line is correct (no extra spaces)
4. Password is correct: `MyPassword123`



