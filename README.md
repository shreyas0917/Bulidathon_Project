# 🐄 AI-Powered Cow Breed Identification & Disease Detection Platform

A national-level hackathon-winning web application for identifying cow breeds, detecting diseases (Foot & Mouth Disease, Lumpy Skin Disease), and providing AI-powered advisory services.

## 🚀 Features

- **Breed Identification**: AI-powered cow breed recognition with detailed breed information
- **Disease Detection**: Automatic detection of Foot & Mouth Disease (FMD) and Lumpy Skin Disease (LSD)
- **Risk Assessment**: Intelligent risk scoring based on disease confidence and breed vulnerability
- **AI Chatbot**: Conversational AI assistant for disease treatment, prevention, and care guidance
- **Multi-language Support**: English, Hindi, and Marathi
- **Modern UI/UX**: Smooth animations, responsive design, and intuitive user experience

## 🛠️ Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- Framer Motion
- Lottie React
- React i18next
- ShadCN UI

### Backend
- Node.js + Express
- MongoDB Atlas
- JWT Authentication
- RESTful APIs

### AI/ML Services
- Roboflow API (Breed Identification & Disease Detection)
- Google Gemini Pro API (AI Chatbot)

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd cow-ai-platform
```

2. **Install dependencies**
```bash
npm run install:all
```

3. **Set up environment variables**

Create `.env` files in both `frontend/` and `backend/` directories (see `.env.example` files)

4. **Run development servers**

Terminal 1 (Frontend):
```bash
npm run dev:frontend
```

Terminal 2 (Backend):
```bash
npm run dev:backend
```

## 🔑 Required API Keys

**See [API_KEYS_REQUIRED.md](./API_KEYS_REQUIRED.md) for complete setup instructions.**

Required services:
- MongoDB Atlas (Database)
- Roboflow API (Breed & Disease Detection)
- Google Gemini Pro API (AI Chatbot)
- JWT Secret (Generate your own)

## 📁 Project Structure

```
cow-ai-platform/
├── frontend/          # React + Vite application
├── backend/           # Node.js + Express API
├── package.json       # Root package.json
└── README.md          # This file
```



