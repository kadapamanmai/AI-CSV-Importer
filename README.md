# AI CSV Importer 🚀

An AI-powered CSV Importer that intelligently extracts CRM lead information from CSV files with different formats and converts them into a standardized CRM structure using AI.

## 📌 Overview

AI CSV Importer automatically understands CSV files exported from different platforms and maps them into a common CRM format. It eliminates manual column mapping by using AI.

## ✨ Features

- Upload CSV files
- Preview uploaded data
- AI-powered field mapping
- Automatic CRM data extraction
- Skip invalid records
- Responsive user interface
- Fast CSV parsing
- Public deployment

## 🛠 Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- TypeScript
- Multer
- Papa Parse

### AI
- OpenRouter API

### Deployment
- Vercel (Frontend)
- Render (Backend)

## 📂 Project Structure

```
AI-CSV-Importer/
│
├── frontend/
│   ├── app/
│   ├── components/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── uploads/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/kadapamanmai/AI-CSV-Importer.git
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on:

```
http://localhost:3000
```

### Backend

```bash
cd backend
npm install
npm run dev
```

Runs on:

```
http://localhost:5000
```

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
OPENROUTER_API_KEY=your_openrouter_api_key
PORT=5000
```

## 📡 API Endpoints

### Upload CSV

```
POST /api/upload
```

Uploads and parses the CSV file.

### Import CRM Data

```
POST /api/import
```

Uses AI to convert CSV rows into CRM-ready records.

## 🚀 Deployment

- **Frontend:** Vercel
- **Backend:** Render

## 📋 Workflow

1. Upload CSV
2. Preview Data
3. AI Maps Columns
4. Import CRM Records
5. View Results

## 🔮 Future Improvements

- User Authentication
- Database Integration
