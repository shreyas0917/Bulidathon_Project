# 🔗 MongoDB Connection String Setup

## Your MongoDB Connection String

You provided:
```
mongodb+srv://shreyasw9704:<db_password>@cluster0.cfypp.mongodb.net/?appName=Cluster0
```

## ✅ What You Need to Do

### Step 1: Replace `<db_password>`
Replace `<db_password>` with your actual MongoDB database password.

**Example:**
If your password is `MyPassword123`, it becomes:
```
mongodb+srv://shreyasw9704:MyPassword123@cluster0.cfypp.mongodb.net/?appName=Cluster0
```

### Step 2: Add Database Name
Add `/cow-ai` before the `?` to specify the database name.

**Final format:**
```
mongodb+srv://shreyasw9704:YOUR_PASSWORD@cluster0.cfypp.mongodb.net/cow-ai?retryWrites=true&w=majority
```

### Step 3: Update `.env` File

Create `backend/.env` file with:

```env
PORT=5000
MONGODB_URI=mongodb+srv://shreyasw9704:YOUR_PASSWORD_HERE@cluster0.cfypp.mongodb.net/cow-ai?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_min_32_characters

# Roboflow Workflow API (Already configured!)
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2

# Gemini API (Already configured!)
GEMINI_API_KEY=AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo
```

---

## 🔐 Important Notes

### Password Special Characters
If your password contains special characters, you need to URL-encode them:

| Character | URL-Encoded |
|-----------|-------------|
| `@` | `%40` |
| `#` | `%23` |
| `$` | `%24` |
| `%` | `%25` |
| `&` | `%26` |
| `+` | `%2B` |
| `=` | `%3D` |
| `?` | `%3F` |
| `/` | `%2F` |

**Example:**
If password is `My@Pass#123`, use: `My%40Pass%23123`

---

## ✅ Quick Checklist

1. [ ] Replace `<db_password>` with your actual password
2. [ ] Add `/cow-ai` before the `?` (database name)
3. [ ] URL-encode any special characters in password
4. [ ] Update `MONGODB_URI` in `backend/.env`
5. [ ] Generate JWT secret (see below)
6. [ ] Test connection

---

## 🔑 Generate JWT Secret

Run this command:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and use it as `JWT_SECRET` in your `.env` file.

---

## 🧪 Test Your Connection

After setting up `.env`, start the backend:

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

If you see an error, check:
- Password is correct
- Special characters are URL-encoded
- IP address is whitelisted in MongoDB Atlas (Network Access → Add `0.0.0.0/0`)

---

## 📝 Final `.env` File Example

```env
PORT=5000
MONGODB_URI=mongodb+srv://shreyasw9704:MyPassword123@cluster0.cfypp.mongodb.net/cow-ai?retryWrites=true&w=majority
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6

ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2

GEMINI_API_KEY=AIzaSyABAWLXt9HU_bY3z7o4LtQgAql8F0dLpxo
```

**Just replace `MyPassword123` with your actual password!** 🔐



