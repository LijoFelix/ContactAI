# ✦ ContactAI – AI-Powered Chatbot

A modern, intelligent AI chatbot built with **Node.js, Express.js, JavaScript, and the Google Gemini API**. ContactAI remembers conversation context across turns and delivers fast, helpful responses through a sleek, interactive interface.

## 🌐 Live Demo

[Open ContactAI](https://contactai.onrender.com)

## 📸 Project Preview

A responsive chatbot interface featuring a modern **violet-and-black** theme, optimized for both desktop and mobile screens.

## ✨ Features

- **Google Gemini Integration** — Generates intelligent, context-aware responses.
- **Multi-Turn Conversation Memory** — Tracks context seamlessly across messages.
- **Unique Conversation IDs** — Keeps each chat session isolated.
- **Smart Context Window** — Limits retained context to a maximum of 10 turns per interaction.
- **Custom System Prompt** — Tailored AI personality and instructions.
- **Resilient Backend** — Built-in API error handling and request timeout protection.
- **Responsive UI** — Clean layout across desktop and mobile devices.
- **Secure Key Management** — API keys loaded strictly through environment variables.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| **HTML5** | Frontend structure |
| **CSS3** | Styling and responsive layout |
| **JavaScript** | Client-side interactions |
| **Node.js** | Backend runtime |
| **Express.js** | REST API and static file server |
| **Google Gemini API** | AI response generation |
| **dotenv** | Environment variable management |
| **Git & GitHub** | Version control |
| **Render** | Cloud hosting and deployment |

## 📂 Project Structure

```text
ContactAI/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js
├── .env              # Local secrets (gitignored)
├── .env.example      # Placeholder environment template
├── .gitignore
├── package.json
└── package-lock.json
```

## ⚙️ Local Setup

### 1. Clone the repository

```bash
git clone [https://github.com/LijoFelix/ContactAI.git](https://github.com/LijoFelix/ContactAI.git)
cd ContactAI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root (or copy `.env.example`):

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

Get your API key from [Google AI Studio](https://aistudio.google.com/apikey).

> **Note:** Never commit your actual `.env` file or share your API key publicly.

### 4. Start the server

```bash
npm start
```

### 5. Open in your browser

```text
http://localhost:3000
```

## 🧠 How Conversation Memory Works

ContactAI tracks context across messages using **unique conversation IDs** and the **Gemini Interactions API**:

- The backend stores the latest interaction ID and turn count for each active conversation.
- After **10 turns**, a fresh interaction starts automatically to keep the context window bounded.
- Conversation state is held in server memory and resets whenever the server restarts.

## 🔐 Security

- API keys are stored exclusively in environment variables.
- `.env` is excluded from version control via `.gitignore`.
- `.env.example` contains placeholder values only.

## 🚀 Deployment

ContactAI is deployed on **Render**.

**Live URL:** [https://contactai.onrender.com](https://contactai.onrender.com)

## 👨‍💻 Developer

**Lijo Felix F V**

B.Tech – Information Technology

GitHub: [LijoFelix](https://github.com/LijoFelix)
