# 🚀 Deployment Guide

This guide covers deploying the Cow AI Platform to production.

## Frontend Deployment (Vercel/Netlify)

### Option 1: Vercel

1. **Install Vercel CLI** (optional):
```bash
npm i -g vercel
```

2. **Deploy**:
```bash
cd frontend
vercel
```

3. **Set Environment Variables** in Vercel Dashboard:
   - `VITE_API_URL` = Your backend API URL

### Option 2: Netlify

1. **Build the project**:
```bash
cd frontend
npm run build
```

2. **Deploy**:
   - Drag and drop the `dist` folder to Netlify
   - Or use Netlify CLI: `netlify deploy --prod`

3. **Set Environment Variables** in Netlify Dashboard

### Option 3: GitHub Pages

1. Update `vite.config.js`:
```js
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

2. Build and deploy:
```bash
cd frontend
npm run build
# Deploy dist/ folder to GitHub Pages
```

---

## Backend Deployment (Railway/Render/Heroku)

### Option 1: Railway

1. **Connect your GitHub repo** to Railway
2. **Set root directory** to `backend`
3. **Add environment variables**:
   - Copy all from `backend/.env`
4. **Deploy** - Railway auto-deploys on push

### Option 2: Render

1. **Create new Web Service** on Render
2. **Connect GitHub repo**
3. **Settings**:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
4. **Add environment variables**
5. **Deploy**

### Option 3: Heroku

1. **Install Heroku CLI**
2. **Login**:
```bash
heroku login
```

3. **Create app**:
```bash
cd backend
heroku create your-app-name
```

4. **Set environment variables**:
```bash
heroku config:set MONGODB_URI=your_uri
heroku config:set JWT_SECRET=your_secret
# ... add all other variables
```

5. **Deploy**:
```bash
git push heroku main
```

---

## Environment Variables for Production

### Frontend (Vercel/Netlify)
```env
VITE_API_URL=https://your-backend-api.com/api
```

### Backend (Railway/Render/Heroku)
```env
PORT=5000
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
ROBOFLOW_API_KEY=your_roboflow_key
ROBOFLOW_BREED_MODEL_ID=your_breed_model_id
ROBOFLOW_DISEASE_MODEL_ID=your_disease_model_id
GEMINI_API_KEY=your_gemini_key
```

---

## CORS Configuration

If deploying frontend and backend separately, ensure CORS is configured:

In `backend/server.js`, update CORS:
```js
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-frontend-domain.com'],
  credentials: true
}))
```

---

## MongoDB Atlas Production Setup

1. **Create production cluster** (or use existing)
2. **Whitelist production IPs**:
   - Add your hosting provider's IP ranges
   - Or use `0.0.0.0/0` (less secure, but works)
3. **Use connection string** with production database name

---

## Security Checklist

- [ ] Use strong JWT secret (32+ characters)
- [ ] MongoDB connection string uses strong password
- [ ] CORS configured for production domains only
- [ ] Environment variables not committed to git
- [ ] API keys are production keys (not test keys)
- [ ] HTTPS enabled for both frontend and backend
- [ ] Rate limiting enabled (if needed)

---

## Monitoring

### Recommended Tools:
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Uptime Robot** - Uptime monitoring

---

## Troubleshooting

### Frontend can't connect to backend
- Check `VITE_API_URL` is correct
- Verify CORS settings
- Check backend is running

### Backend errors
- Check MongoDB connection
- Verify all environment variables
- Check API key quotas
- Review server logs

---

## Quick Deploy Commands

### Full Stack on Railway
```bash
# Deploy backend
cd backend
railway up

# Deploy frontend separately
cd frontend
vercel --prod
```

### Full Stack on Render
- Deploy backend as Web Service
- Deploy frontend as Static Site
- Connect both to same GitHub repo

---

Good luck with deployment! 🚀



