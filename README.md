
# RUDHRA AI 🤖

### An AI-Powered Desktop and Web Assistant

RUDHRA AI is a student-led AI project focused on building an intelligent assistant that combines Large Language Models (LLMs), natural language interaction, voice capabilities, and desktop automation.

The project aims to evolve beyond a traditional chatbot into a modular AI assistant capable of understanding user requests, planning tasks, executing approved operations, and verifying results.

**RUDHRA AI is actively evolving through continuous development, experimentation, and collaboration.**

---

## 🌐 Live Project

**Live Website:** https://rudhra-ai-1.onrender.com/

**GitHub Repository:** https://github.com/mehullohar07/RUDHRA-AI

**Deployment Platform:** Render

---

## 🎯 Project Vision

The vision of RUDHRA AI is to develop a smart, modular, and extensible AI assistant that combines:

- Artificial Intelligence and LLM integration
- Natural Language Understanding
- Voice interaction
- Desktop and web interfaces
- Controlled PC automation
- Multi-agent architecture
- Intelligent task planning
- Task execution and verification

The long-term goal is to build an assistant that can understand what users want, plan how to accomplish it, execute approved actions, and verify the outcome.

---

## ✨ Current Features

- Python-based backend
- Groq API integration
- Local LLM integration using Ollama
- Qwen3 1.7B local model support
- FastAPI backend
- CLI interface
- Tkinter desktop GUI
- Voice recognition foundation
- Text-to-speech foundation
- Shared AI response interface
- Environment-based configuration
- Web frontend
- Live website deployment on Render

---

## 🧠 AI and LLM Architecture

RUDHRA AI follows a provider-independent approach to support different language models.

### Supported LLM Providers

| Provider | Model | Status |
|---|---|---|
| Ollama | Qwen3 1.7B | Integrated and API-tested |
| Groq | GPT-OSS-20B | Existing integration preserved |

### Local AI

The local AI provider communicates with Ollama through its local HTTP API.

Current local model:

`qwen3:1.7b`

### Cloud AI

Groq provides cloud-based LLM access through its API.

Current configured model:

`openai/gpt-oss-20b`

### Provider Configuration

The active provider is configured through environment variables.

The existing `get_ai_response(prompt)` function interface is retained for compatibility with existing application components.

---

## 🛠️ Technology Stack

### Programming Languages
- Python
- HTML
- CSS
- JavaScript

### AI and Backend
- Groq API
- Ollama
- Qwen3
- FastAPI

### Desktop Application
- Tkinter
- Speech Recognition
- Text-to-Speech

### Web Development
- HTML
- CSS
- JavaScript

### Development and Deployment
- Git
- GitHub
- Visual Studio Code
- Render

---

## 📁 Project Structure

```text
RUDHRA-AI/
│
├── core/
│   └── assistant.py
│
├── modules/
│   └── llm.py
│
├── gui/
│
├── tests/
│
├── Rudhra-Ai-Web/
│
├── api.py
├── main.py
├── requirements.txt
├── .env
├── .gitignore
└── README.md
```

*Note: This is a simplified representation of the project structure. Additional files and modules may exist.*

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mehullohar07/RUDHRA-AI.git
```

### 2. Open the Project Folder

```bash
cd RUDHRA-AI
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Environment

Windows:

```powershell
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🦙 Local LLM Setup

### 1. Install Ollama

Download Ollama from:

https://ollama.com/

### 2. Download Qwen3

```bash
ollama pull qwen3:1.7b
```

### 3. Verify the Model

```bash
ollama list
```

---

## 🔐 Environment Configuration

Create a local `.env` file in the project root.

For local AI:

```env
RUDHRA_LLM_PROVIDER=ollama

OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen3:1.7b

GROQ_FALLBACK_ENABLED=false
```

For Groq, configure your API key:

```env
GROQ_API_KEY=your_groq_api_key
```

**Security Notice:**

- Never upload `.env` files to GitHub.
- Never expose API keys or credentials.
- Keep sensitive configuration local.

---

## 🚀 Running the FastAPI Backend

Run the following command from the project root:

```bash
python -m uvicorn api:app --host 127.0.0.1 --port 8000 --reload
```

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| POST | `/api/chat` | Send a message to RUDHRA AI |

### API Documentation

http://127.0.0.1:8000/docs

### Health Check

http://127.0.0.1:8000/api/health

### Example Chat Request

```json
{
  "message": "Who are you?"
}
```

---

## 👥 Team and Responsibilities

| Team Member | Role | Responsibilities |
|---|---|---|
| Mehul Lohar | Project Lead & AI/Python Backend Developer | LLM integration, Python backend, AI architecture |
| Bheru | PC Automation Developer | Desktop automation engine |
| Kamlesh | Frontend Developer | Website frontend development |

The team follows a collaborative development approach with separate responsibilities for backend, frontend, and automation.

---

## 📌 Development Roadmap

### Completed

- Python backend foundation
- Groq API integration
- Shared AI response function
- CLI and Tkinter GUI foundation
- FastAPI backend
- Ollama installation and verification
- Qwen3 1.7B local model testing
- Local LLM provider implementation
- Successful FastAPI-to-Ollama integration test
- Web frontend deployment
- Live website availability

### In Progress

- CLI compatibility testing with local LLM
- Tkinter GUI compatibility testing
- Provider switching tests
- Fallback and error-handling tests
- Local model performance optimization
- Frontend and backend integration improvements
- Desktop automation integration

### Planned

- Improved natural language understanding
- Provider-independent LLM architecture
- Multi-agent system
- Intelligent task planning
- Controlled desktop automation
- Task execution verification
- Improved voice interaction
- Expanded web assistant capabilities

---

## ⚠️ Development Notice

RUDHRA AI is an evolving project.

Some features are experimental or under development. Local model performance depends on available system hardware.

AI-generated responses may contain errors. Sensitive actions and desktop operations should require appropriate validation and user confirmation.

---

## 🌱 Project Philosophy

RUDHRA AI is a learning-driven engineering project built around experimentation, collaboration, and continuous improvement.

Our goal is to explore practical AI engineering and gradually turn ideas into meaningful technology.

**This is only the beginning of RUDHRA AI's journey.**

---

## 🔗 Important Links

- **Live Website:** https://rudhra-ai-1.onrender.com/
- **GitHub Repository:** https://github.com/mehullohar07/RUDHRA-AI
- **Ollama:** https://ollama.com/
- **FastAPI Documentation:** http://127.0.0.1:8000/docs

---

**Developed with curiosity, creativity, and a passion for technology.**
