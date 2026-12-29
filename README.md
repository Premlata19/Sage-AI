# Sage AI 🤖

Sage AI is an AI-powered chatbot application inspired by ChatGPT. It allows users to interact with an AI model, have conversations, and access previous chat threads through a clean and responsive interface.

## 📸 Screenshots

![Sage AI Chat Interface](screenshots/sage-ai-home.webp)

## ✨ Features

- AI-powered conversations using Google Gemini API.
- Create and manage multiple chat threads.
- Store conversation history in MongoDB.
- Markdown rendering for AI responses.
- Code syntax highlighting.
- Loading indicators while generating responses.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Markdown
- Rehype Highlight
- UUID

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini API

## 📁 Project Structure

```text
Sage-AI/
├── Backend/
│   ├── Models/
│   ├── Routes/
│   ├── Utils/
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Premlata19/Sage-AI.git
cd Sage-AI
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
GEMINI_API_KEY=your_gemini_api_key
MONGODB_URL=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔐 Environment Variables

The following environment variables are required:

| Variable | Description |
|---|---|
| GEMINI_API_KEY | Google Gemini API key |
| MONGODB_URL | MongoDB connection string |

Never commit your actual API keys or database credentials.

## 👩‍💻 Author

**Premlata Gupta**

- GitHub: [Premlata19](https://github.com/Premlata19)