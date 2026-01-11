# ✅ Create Your `.env` File - Final Instructions

## 🎯 Your MongoDB Credentials

- **Username:** `Shreyas`
- **Password:** `MyPassword123`
- **Cluster:** `cluster0.bmhgexh.mongodb.net`
- **IP Access:** ✅ Already configured (0.0.0.0/0)

## 📝 Create `backend/.env` File

**Copy and paste this entire content into a new file named `.env` in the `backend/` folder:**

```env
PORT=5000
MONGODB_URI=mongodb+srv://Shreyas:MyPassword123@cluster0.bmhgexh.mongodb.net/cow-ai?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_min_32_characters

# Roboflow Workflow API (Already configured!)
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2

# Gemini API (Already configured!)
GEMINI_API_KEY=AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo
```

## 🔑 Generate JWT Secret

**Run this command in your terminal:**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Copy the output** and replace `your_jwt_secret_key_here_min_32_characters` in the `.env` file.

**Example output:**
```
a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

**After replacing, your `.env` should look like:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://Shreyas:MyPassword123@cluster0.bmhgexh.mongodb.net/cow-ai?retryWrites=true&w=majority
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6

ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2

GEMINI_API_KEY=AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo
```

---

## ✅ Quick Setup Steps

1. **Create the file:**
   - Navigate to `backend/` folder
   - Create a new file named `.env` (no extension)
   - Copy the content above

2. **Generate JWT Secret:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Replace JWT_SECRET** in the `.env` file with the generated value

4. **Test the connection:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

---

## 🧪 Expected Output

When you run `npm run dev`, you should see:

```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

If you see any errors, check:
- ✅ Password is correct: `MyPassword123`
- ✅ Database name is included: `/cow-ai`
- ✅ JWT_SECRET is 32+ characters
- ✅ All API keys are correct

---

## 🎉 You're All Set!

Your `.env` file is ready with:
- ✅ MongoDB connection string (formatted correctly)
- ✅ Roboflow API key
- ✅ Gemini API key
- ⏳ JWT Secret (just needs to be generated)

**Once you generate and add the JWT secret, your backend will be fully configured!** 🚀



