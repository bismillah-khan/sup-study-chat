# 📚 Sup Study Chat

> An intelligent offline study assistant designed to help students learn, practice, and master concepts through interactive conversations, quiz generation, and document analysis.

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Express](https://img.shields.io/badge/Express-4.18.2-lightgrey.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

<img width="959" height="440" alt="Screenshot 2026-03-01 060823" src="https://github.com/user-attachments/assets/67949132-5f4c-41d6-8323-a57ee5cffbbe" />
<img width="959" height="439" alt="Screenshot 2026-03-01 060844" src="https://github.com/user-attachments/assets/e1b329b7-7e0a-4cb0-b2e0-9517137892d3" />
<img width="959" height="442" alt="Screenshot 2026-03-01 060917" src="https://github.com/user-attachments/assets/9b38073d-24a1-494a-bcd8-889ff0051511" />



---

## 📖 Project Description

**Sup Study Chat** is an AI-powered educational assistant that helps students understand complex topics, practice with quizzes, and learn from documents. Built with a focus on accessibility and offline functionality, it provides an intuitive chat-based interface with voice support and intelligent response generation.

### Who is it for?

- 🎓 **Students** seeking quick explanations and study support
- 📝 **Self-learners** who need structured practice questions
- 📄 **Researchers** analyzing PDF documents and notes
- 👨‍🏫 **Educators** creating study materials and assessments

### Core Purpose

Transform the studying experience by providing instant, intelligent assistance for topic explanations, problem-solving, quiz generation, and document comprehension—all through a simple conversational interface.

---

## 🧠 Key Features

### ✨ Current Features

- 🤖 **AI-Powered Study Assistant** - Rule-based intelligent response system for educational queries
- 💬 **Interactive Chat Interface** - Clean, intuitive conversation flow with message history
- 🎤 **Voice Input Support** - Speak your questions using browser speech recognition
- 😊 **Mood-Based Learning Modes** - Switch between Study, Quiz, Casual, and Deep Dive modes
- 📄 **PDF Document Processing** - Upload and extract text from PDF files for analysis
- 📎 **File Attachment System** - Support for multiple file types with preview
- 📝 **Knowledge Topics**:
  - Topic explanations and definitions
  - Step-by-step problem solving
  - Content summarization
  - Quiz and MCQ generation
  - Study plan creation
  - Coding assistance
- 🎨 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Fast & Lightweight** - Optimized performance with minimal dependencies

### 🔮 Planned Features (See [Future Improvements](#-future-improvements))

- Integration with offline LLM models (Phi-2, GPT4All)
- Vector database for semantic search
- Conversation memory and context retention
- Multi-language support
- Advanced analytics dashboard

---

## 🛠 Technologies Used

### Frontend

| Technology | Purpose |
|-----------|---------|
| **React** 18.2.0 | UI framework for building interactive components |
| **Axios** 1.6.0 | HTTP client for API communication |
| **React Scripts** 5.0.1 | Build tooling and development server |
| **Browser Speech API** | Native voice recognition (Web Speech API) |

### Backend

| Technology | Purpose |
|-----------|---------|
| **Node.js** 18+ | JavaScript runtime environment |
| **Express** 4.18.2 | Web application framework |
| **MongoDB** (Optional) | Database for conversation storage |
| **Mongoose** 7.6.3 | MongoDB object modeling |
| **Multer** 1.4.5 | File upload middleware |
| **PDF-Parse** 1.1.1 | PDF text extraction |
| **Helmet** 7.0.0 | Security headers middleware |
| **CORS** 2.8.5 | Cross-origin resource sharing |
| **Express Rate Limit** 7.0.0 | API rate limiting |

### AI & Machine Learning (Optional)

| Technology | Purpose |
|-----------|---------|
| **Python** 3.11 | Optional model download scripts |
| **Transformers** 4.57.6 | HuggingFace model integration (planned) |
| **PyTorch** 2.2.2 | Deep learning framework (planned) |
| **Sentence Transformers** 3.0.1 | Text embedding models (planned) |

### DevOps & Tools

- **dotenv** - Environment variable management
- **Nodemon** - Development auto-reload
- **Git** - Version control

---

## 💻 Installation Guide

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Python** 3.11+ (optional, for model downloads only)
- **MongoDB** (optional, for conversation persistence)
- **Git** for cloning the repository

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/sup-study-chat.git
cd sup-study-chat
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env file with your settings (optional)
nano .env

# Start the backend server
npm start

# For development with auto-reload
npm run dev
```

**Backend will run on:** `http://localhost:5000`

### 3️⃣ Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

**Frontend will open automatically at:** `http://localhost:3000`

### 4️⃣ Optional: Python Environment for Model Downloads

```bash
# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Download models (optional)
python download_model.py
# OR
python scripts/download_models.py
```

---

## ⚙️ Environment Variables

### Backend Configuration (`.env`)

Create a `.env` file in the project root:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB (Optional - runs in stateless mode without it)
MONGO_URI=mongodb://localhost:27017/sup-study-chat

# CORS Origins (comma-separated)
CORS_ORIGINS=http://localhost:3000,http://localhost:5000

# Security
SECRET_KEY=your-secret-key-change-in-production

# File Uploads
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./uploads

# LLM Configuration (Future)
LLM_MODEL_NAME=microsoft/phi-2
LLM_MODEL_PATH=./backend/data/models
MAX_TOKENS=2048
TEMPERATURE=0.7
```

### Frontend Configuration

React uses `process.env` automatically. No additional setup needed for development.

For production builds, set:
```env
REACT_APP_API_URL=http://your-backend-url.com
```

---

## 🗂 Project Structure

```
Sup Study Chat/
│
├── frontend/                    # React frontend application
│   ├── public/                 # Static files
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── VoiceButton.js       # Voice input component
│   │   │   ├── MoodSelector.js      # Learning mode selector
│   │   │   ├── FileAttachment.js    # File upload component
│   │   │   └── ErrorBoundary.js     # Error handling
│   │   ├── services/           # API services
│   │   │   └── api.js               # Axios HTTP client
│   │   ├── App.js              # Main application component
│   │   ├── App.css             # Application styles
│   │   └── index.js            # Entry point
│   ├── package.json            # Frontend dependencies
│   └── README.md
│
├── backend/                     # Node.js/Express backend
│   ├── controllers/            # Request handlers
│   │   └── chatController.js        # Chat logic
│   ├── routes/                 # API routes
│   │   ├── chatRoutes.js            # Chat endpoints
│   │   └── healthRoutes.js          # Health check
│   ├── services/               # Business logic
│   │   └── aiEngine.js              # AI response generation
│   ├── middleware/             # Express middleware
│   │   └── errorHandler.js          # Error handling
│   ├── models/                 # Database models
│   │   └── User.js                  # User schema (optional)
│   ├── utils/                  # Utility functions
│   ├── data/                   # Data storage
│   │   ├── models/                  # LLM model files
│   │   ├── vectors/                 # Vector embeddings
│   │   └── uploads/                 # User uploads
│   ├── server.js               # Express server entry point
│   └── package.json            # Backend dependencies
│
├── scripts/                     # Utility scripts
│   └── download_models.py           # HuggingFace model downloader
│
├── download_model.py            # GGUF model downloader
├── requirements.txt             # Python dependencies (optional)
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
└── README.md                    # This file

```

---

## 🚀 Usage

### Starting a Conversation

1. **Open the app** at `http://localhost:3000`
2. **Type your question** in the input field or click the 🎤 microphone for voice input
3. **Select a learning mode** using the mood selector:
   - 📚 **Study Mode** - Detailed explanations
   - ❓ **Quiz Mode** - Practice questions
   - 💬 **Casual Mode** - Simple explanations
   - 🔬 **Deep Dive** - In-depth analysis
4. **Send your message** and receive intelligent responses

### Uploading Documents

1. Click the 📎 **attachment icon**
2. Select a **PDF file** (or other supported formats)
3. The system will extract and analyze the content
4. Ask questions about the uploaded document

### Voice Commands

- Click the **microphone button**
- Speak your question clearly
- The system will transcribe and process your query

---

## 🔌 API Endpoints

### Chat Endpoints

```http
POST /api/chat
Content-Type: application/json

{
  "message": "Explain quantum physics",
  "mode": "study"
}
```

```http
POST /api/chat/upload
Content-Type: multipart/form-data

file: [PDF File]
```

### Health Check

```http
GET /api/chat/health

Response: {
  "status": "ok",
  "message": "Backend is healthy"
}
```

---

## 🚀 Future Improvements

### High Priority

- [ ] **Offline LLM Integration** - Integrate Phi-2 or GPT4All for advanced responses
- [ ] **Conversation Memory** - Implement context-aware conversations with history
- [ ] **Vector Database** - Add FAISS/ChromaDB for semantic search
- [ ] **User Authentication** - Add login system with JWT tokens
- [ ] **Conversation Export** - Download chat history as PDF/Markdown

### Medium Priority

- [ ] **Analytics Dashboard** - Track learning progress and topics covered
- [ ] **Multi-user Support** - Create separate workspaces for different users
- [ ] **Code Execution** - Run code snippets safely in sandboxed environment
- [ ] **LaTeX Rendering** - Display mathematical equations properly
- [ ] **Dark Mode** - Add theme toggle for better UX

### Low Priority

- [ ] **Voice Output (TTS)** - Read responses aloud
- [ ] **Multi-language Support** - Translate interface and responses
- [ ] **Mobile App** - React Native version
- [ ] **Cloud Deployment** - Deploy to AWS/Azure/GCP
- [ ] **Enhanced UI Animations** - Add smooth transitions and loading states
- [ ] **Plugin System** - Allow custom integrations
- [ ] **Collaborative Features** - Study groups and shared sessions

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Contribution Workflow

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/sup-study-chat.git
   cd sup-study-chat
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, documented code
   - Follow existing code style
   - Add tests if applicable

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Describe your changes clearly
   - Reference any related issues

### Coding Standards

- **JavaScript/React**: Follow [Airbnb Style Guide](https://github.com/airbnb/javascript)
- **Naming**: Use camelCase for variables, PascalCase for components
- **Comments**: Document complex logic and functions
- **Commits**: Use [Conventional Commits](https://www.conventionalcommits.org/)
  - `feat:` New features
  - `fix:` Bug fixes
  - `docs:` Documentation changes
  - `style:` Formatting changes
  - `refactor:` Code restructuring
  - `test:` Adding tests
  - `chore:` Maintenance tasks

### Testing Guidelines

- Test new features before submitting PR
- Ensure backend starts without errors: `npm start`
- Ensure frontend builds successfully: `npm run build`
- Check for console errors in browser
- Verify API endpoints with Postman/Thunder Client

---

## 🛡 Project Rules

### ⚠️ Important Guidelines

1. **Do NOT break working features** - Always test before committing
2. **Do NOT remove required dependencies** - Check usage before uninstalling
3. **Keep code clean and optimized** - Follow DRY principles
4. **Ensure project runs successfully** - Both frontend and backend must start
5. **Follow industry best practices** - Security, performance, scalability
6. **Document your changes** - Update README and inline comments
7. **Respect the architecture** - Maintain separation of concerns
8. **Handle errors gracefully** - Use try-catch and error boundaries

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Bismillah Khan** - *Initial work* - [GitHub Profile](https://github.com/bismillah-khan)

---

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js community for robust backend tooling
- HuggingFace for open-source models
- All contributors who help improve this project

---

## 📞 Support

- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/sup-study-chat/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/sup-study-chat/discussions)
- 📧 **Email**: bismillahkhanabbasi@gmail.com

---

## ⭐ Star History

If you find this project helpful, please consider giving it a star! ⭐

---

<div align="center">

**Made with ❤️ for students worldwide**

[⬆ Back to Top](#-sup-study-chat)

</div>
