# Environment Variables Setup

Create a `.env` file in the `backend/` directory with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key_here_min_32_chars
ROBOFLOW_API_KEY=xEV8Rsd1HyUyd6dUsq4k
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2
GEMINI_API_KEY=AIzaSyCioaatRHCMtkkE-wX02c786oRfhEK0_gY
```

**Note:** The API keys above are already configured. You can use them directly or replace with your own.

## How to Get API Keys

### 1. MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get your connection string from "Connect" → "Connect your application"
5. Replace `<password>` with your database password

### 2. Roboflow Workflow API
The project uses Roboflow Workflow API which combines breed identification and disease detection in a single call.

**Already Configured:**
- API Key: `xEV8Rsd1HyUyd6dUsq4k`
- Workflow URL: `https://serverless.roboflow.com/arnav-nvjtj/workflows/detect-and-classify-2`

**Alternative Workflows Available:**
- `detect-and-classify-3`
- `detect-and-classify-4`

To use a different workflow, update `ROBOFLOW_WORKFLOW_URL` in your `.env` file.

### 3. Google Gemini API Key
**Already Configured:**
- API Key: `AIzaSyCioaatRHCMtkkE-wX02c786oRfhEK0_gY`

To get your own:
1. Go to https://makersuite.google.com/app/apikey or https://ai.google.dev/
2. Sign in with your Google account
3. Create a new API key
4. Copy the API key

### 4. JWT Secret
Generate a random string (minimum 32 characters) for JWT token signing. You can use:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

