# 🔑 Required API Keys & Setup

This document lists all the API keys and services you need to set up for the Cow AI Platform to work.

## 📋 Summary of Required Keys

1. **MongoDB Atlas** - Database (Free tier available)
2. **Roboflow API** - Cow breed identification & disease detection (Free tier available)
3. **Google Gemini Pro API** - AI chatbot (Free tier available)
4. **JWT Secret** - Generate your own (no external service needed)

---

## 1. MongoDB Atlas (Database)

### Why needed:
- Store user accounts
- Save scan history
- Store chat conversations

### How to get:
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (free tier: M0)
4. Create a database user:
   - Go to "Database Access" → "Add New Database User"
   - Choose username and password
5. Whitelist your IP:
   - Go to "Network Access" → "Add IP Address"
   - For development: Add `0.0.0.0/0` (allows all IPs)
6. Get connection string:
   - Go to "Database" → "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with your database name (e.g., `cow-ai`)

### Example connection string:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cow-ai?retryWrites=true&w=majority
```

### Add to `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cow-ai?retryWrites=true&w=majority
```

---

## 2. Roboflow Workflow API (AI Models)

### Why needed:
- Cow breed identification from images
- Disease detection (Foot & Mouth Disease, Lumpy Skin Disease)
- Combined workflow that detects both breed and disease in one API call

### ✅ Already Configured!

**Your API Keys:**
- **API Key:** `xEV8Rsd1HyUyd6dUsq4k`
- **Workflow URL:** `https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2`

**Alternative Workflows Available:**
- `detect-and-classify-3`
- `detect-and-classify-4`

### How It Works:
The workflow API accepts base64-encoded images and returns both breed and disease predictions in a single response. This is more efficient than calling separate models.

### Add to `.env`:
```env
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2
```

**Note:** The code includes intelligent fallback responses if the API fails, so the app will still work for demos (with mock data).

---

## 3. Google Gemini Pro API (AI Chatbot)

### Why needed:
- Conversational AI chatbot
- Disease treatment advice
- Prevention guidance
- Multilingual responses (English, Hindi, Marathi)

### ✅ Already Configured!

**Your API Key:** `AIzaSyCioaatRHCMtkkE-wX02c786oRfhEK0_gY`

### To Get Your Own (Optional):
1. Go to https://makersuite.google.com/app/apikey
   - Or visit https://ai.google.dev/ and get API key
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key

### Free Tier Limits:
- 60 requests per minute
- 1,500 requests per day
- Sufficient for hackathon/demo purposes

### Add to `.env`:
```env
GEMINI_API_KEY=AIzaSyCioaatRHCMtkkE-wX02c786oRfhEK0_gY
```

---

## 4. JWT Secret (Authentication)

### Why needed:
- Sign and verify JWT tokens for user authentication
- No external service required

### How to generate:
Run this command in your terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Or use an online generator:
- https://randomkeygen.com/
- Use the "CodeIgniter Encryption Keys" (256-bit)

### Requirements:
- Minimum 32 characters
- Random and secure
- Keep it secret!

### Add to `.env`:
```env
JWT_SECRET=your_generated_secret_key_minimum_32_characters_long
```

---

## 📝 Complete `.env` File Template

Create `backend/.env`:

```env
# Server
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cow-ai?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your_generated_jwt_secret_key_minimum_32_characters

# Roboflow Workflow API (Already configured!)
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2

# Google Gemini API (Already configured!)
GEMINI_API_KEY=AIzaSyCioaatRHCMtkkE-wX02c786oRfhEK0_gY
```

---

## ✅ Verification Checklist

Before running the app, ensure:

- [ ] MongoDB Atlas cluster is running
- [ ] Database user is created
- [ ] IP address is whitelisted
- [ ] MongoDB connection string is correct
- [ ] Roboflow API key is valid
- [ ] Roboflow model IDs are correct (or use fallback)
- [ ] Gemini API key is valid
- [ ] JWT secret is at least 32 characters
- [ ] All environment variables are in `backend/.env`
- [ ] Frontend `.env` has `VITE_API_URL` set

---

## 🚨 Troubleshooting

### MongoDB Connection Issues
- Check IP whitelist includes your IP or `0.0.0.0/0`
- Verify username and password in connection string
- Ensure cluster is not paused

### Roboflow API Issues
- Verify API key is correct: `xEV8Rsd1HyUyd6dUsq4k`
- Check workflow URL is correct
- Ensure you have API credits/quota
- Try alternative workflows (detect-and-classify-3 or detect-and-classify-4)
- **Note:** Code includes fallback responses for demo purposes

### Gemini API Issues
- Check API key is valid
- Verify you haven't exceeded free tier limits
- Check API key has proper permissions

### JWT Issues
- Ensure JWT_SECRET is at least 32 characters
- Don't use common/predictable secrets
- Keep it secure and don't commit to git

---

## 💡 Tips for Hackathon

1. **Set up early**: Get all API keys before the hackathon starts
2. **Test APIs**: Verify each API works individually
3. **Fallback plans**: The code includes fallback responses for Roboflow if API fails
4. **Documentation**: Keep this file handy during presentation
5. **Demo mode**: For demo, you can use mock data if APIs have issues

---

## 📞 Support

If you encounter issues:
1. Check API service status pages
2. Verify all keys are correct
3. Check API quotas/limits
4. Review error logs in backend console

Good luck with your hackathon! 🚀

