# 🔐 MongoDB Setup Instructions

## How to Get Your MongoDB Connection String

### Step 1: Create MongoDB Atlas Account
1. Go to **https://www.mongodb.com/cloud/atlas**
2. Click **"Try Free"** or **"Sign Up"**
3. Create a free account (no credit card required for free tier)

### Step 2: Create a Cluster
1. After signing up, you'll be prompted to create a cluster
2. Choose **"M0 Free"** tier (Free forever)
3. Select a cloud provider and region (choose closest to you)
4. Click **"Create Cluster"** (takes 3-5 minutes)

### Step 3: Create Database User
1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter a username (e.g., `cowai_user`)
5. Enter a strong password (save this!)
6. Set privileges to **"Read and write to any database"**
7. Click **"Add User"**

### Step 4: Whitelist Your IP Address
1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. For development, click **"Allow Access from Anywhere"** (adds `0.0.0.0/0`)
   - Or add your specific IP address
4. Click **"Confirm"**

### Step 5: Get Connection String
1. Go to **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** as driver
5. Copy the connection string (looks like this):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Connection String
Replace the placeholders in the connection string:
- Replace `<username>` with your database username (from Step 3)
- Replace `<password>` with your database password (from Step 3)
- Add database name at the end: `?retryWrites=true&w=majority` → `?retryWrites=true&w=majority&appName=cow-ai`

**Final format:**
```
mongodb+srv://cowai_user:your_password@cluster0.xxxxx.mongodb.net/cow-ai?retryWrites=true&w=majority
```

---

## 📋 How to Share Your MongoDB Connection String

### Option 1: Share the Connection String Directly
Just paste your MongoDB connection string here, and I'll update the `.env` file for you.

**Format:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cow-ai?retryWrites=true&w=majority
```

### Option 2: Update `.env` File Manually
1. Open `backend/.env` file
2. Find the line: `MONGODB_URI=your_mongodb_atlas_connection_string_here`
3. Replace `your_mongodb_atlas_connection_string_here` with your actual connection string
4. Save the file

**Example:**
```env
MONGODB_URI=mongodb+srv://cowai_user:MyPassword123@cluster0.abc123.mongodb.net/cow-ai?retryWrites=true&w=majority
```

---

## 🔒 Security Notes

⚠️ **Important:**
- Never commit your `.env` file to Git (it's already in `.gitignore`)
- Never share your connection string publicly
- The connection string contains your password - keep it secure
- You can regenerate your password anytime in MongoDB Atlas

---

## ✅ Verification

After adding your MongoDB URI, test the connection:

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Look for this message:
   ```
   ✅ Connected to MongoDB
   🚀 Server running on port 5000
   ```

3. If you see an error, check:
   - Username and password are correct
   - IP address is whitelisted
   - Connection string format is correct
   - Cluster is not paused

---

## 🆘 Troubleshooting

### "Authentication failed"
- Check username and password are correct
- Make sure special characters in password are URL-encoded

### "IP not whitelisted"
- Go to Network Access in MongoDB Atlas
- Add your IP or use `0.0.0.0/0` for development

### "Connection timeout"
- Check your internet connection
- Verify cluster is not paused
- Try the connection string again

---

**Once you have your MongoDB connection string, just paste it here and I'll update the `.env` file for you!** 🚀



