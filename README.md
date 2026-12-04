# ✦ ContactAI – AI-Powered Chatbot

A modern, intelligent AI chatbot built with **Node.js, Express.js, JavaScript, and Google Gemini AI**. ContactAI provides helpful responses, remembers conversation context, and offers an interactive chat experience.

## 🌐 Live Demo

[Open ContactAI](https://contactai.onrender.com)

## 📸 Project Preview

A responsive chatbot interface featuring a modern violet-and-black theme.

## ✨ Features

- AI-powered conversations using Google Gemini.
- Multi-turn conversation memory.
- Unique conversation IDs.
- Context management with a maximum of 10 turns per interaction.
- Custom AI system prompt and personality.
- API error handling and request timeout protection.
- Responsive interface for desktop and mobile.
- Secure API key management using environment variables.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactions |
| Node.js | Backend runtime |
| Express.js | API and server |
| Google Gemini API | AI responses |
| dotenv | Environment configuration |
| Git & GitHub | Version control |
| Render | Cloud deployment |

## 📂 Project Structure

```text
ContactAI/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/LijoFelix/ContactAI.git
```

### 2. Navigate to the project

```bash
cd ContactAI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

Get your API key from [Google AI Studio](https://aistudio.google.com/apikey).

Never upload your actual `.env` file or API key to GitHub.

### 5. Start the application

```bash
npm start
```

### 6. Open in your browser

```text
http://localhost:3000
```

## 🧠 Conversation Memory

ContactAI uses conversation IDs and the Gemini Interactions API to maintain context across multiple messages.

The backend stores the latest interaction ID and turn count for each conversation. After 10 turns, a new interaction starts to limit the retained context.

Conversation state is stored in server memory and resets when the server restarts.

## 🔐 Security

- API keys are stored in environment variables.
- `.env` is excluded using `.gitignore`.
- `.env.example` contains placeholder values only.

## 🚀 Deployment

The application is deployed using Render.

**Live URL:** https://contactai.onrender.com

## 👨‍💻 Developer

**Lijo Felix F V**

B.Tech – Information Technology

GitHub: [LijoFelix](https://github.com/LijoFelix)

## 📄 License

This project is licensed under the MIT License.