
# RUDHRA AI 🤖

**An AI-powered Desktop and Web Assistant**

RUDHRA AI is an AI assistant project designed to explore artificial intelligence, natural language understanding, voice interaction, and desktop automation.

The project aims to develop a modular assistant that can understand user requests, generate intelligent responses, plan tasks, and interact with supported tools through controlled execution.

RUDHRA AI is currently under active development.

---

## 🎯 Project Vision

The vision of RUDHRA AI is to build a smart, modular, and extensible AI assistant that combines:

- Artificial Intelligence and LLM integration
- Natural Language Processing
- Voice interaction
- Desktop and web interfaces
- Controlled PC automation
- Multi-agent architecture
- Intelligent task planning

The long-term goal is to create an assistant that does more than answer questions: it should understand tasks, plan actions, execute approved operations, and verify results.

---

## ✨ Current Features

- Python-based backend
- Groq API integration
- Local LLM integration using Ollama
- Qwen3 1.7B local model support
- FastAPI backend
- CLI interface
- Tkinter desktop GUI
- Voice recognition
- Text-to-speech support
- Shared AI response function
- Environment-based configuration

---

## 🧠 AI and LLM Architecture

RUDHRA AI uses a provider-independent approach to support different language models.

### Supported Providers

| Provider | Model | Status |
|---|---|---|
| Ollama | Qwen3 1.7B | Integrated and API-tested |
| Groq | GPT-OSS-20B | Existing integration preserved |

### Local AI

The local AI provider uses Ollama to communicate with locally installed language models through its HTTP API.

Current local model:

`qwen3:1.7b`

### Cloud AI

Groq provides cloud-based LLM access through its API.

Current configured model:

`openai/gpt-oss-20b`

### Provider Configuration

The active provider is configured using environment variables.

The existing `get_ai_response(prompt)` interface is retained so that existing application components can continue using the same AI response function.

---

## 🛠️ Tech Stack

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
- Python

### Desktop Application
- Tkinter
- Speech Recognition
- Text-to-Speech

### Development Tools
- Git
- GitHub
- Visual Studio Code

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

*Note: This is the currently documented high-level structure. Additional files and modules may exist as development progresses.*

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

Activate it on Windows:

```powershell
venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Install Ollama

Download and install Ollama:

https://ollama.com/

### 6. Download the Local Model

```bash
ollama pull qwen3:1.7b
```

Verify installation:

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

**Security:** Never upload `.env`, API keys, passwords, or other credentials to GitHub.

---

## 🚀 Running the FastAPI Backend

Start the backend from the project root:

```bash
python -m uvicorn api:app --host 127.0.0.1 --port 8000 --reload
```

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| POST | `/api/chat` | Send a message to RUDHRA AI |

### API Documentation

Once the server is running:

http://127.0.0.1:8000/docs

### Health Check

http://127.0.0.1:8000/api/health

### Example Chat Request

```json
{
  "message": "Who are you?"
}
```

Example response:

```json
{
  "reply": "I am RUDHRA AI, an AI assistant..."
}
```

---

## 👥 Team and Responsibilities

| Team Member | Role | Responsibilities |
|---|---|---|
| Mehul Lohar | Project Lead & AI/Python Backend Developer | AI integration, backend development, LLM architecture |
| Bheru | PC Automation Developer | Desktop automation engine |
| Kamlesh | Frontend Developer | Website frontend development |

Additional contributors may participate in development under team coordination.

---

## 📌 Development Roadmap

### Completed
- Python backend foundation
- Groq API integration
- Shared AI response function
- CLI and Tkinter GUI foundation
- Voice interaction foundation
- FastAPI backend
- Ollama installation and verification
- Qwen3 1.7B local model testing
- Local LLM provider implementation
- Successful FastAPI-to-Ollama integration test

### In Progress
- CLI compatibility testing
- Tkinter GUI compatibility testing
- LLM provider switching tests
- Error handling and fallback testing
- Local model performance optimization
- Frontend and backend integration

### Planned
- Improved natural language understanding
- Provider-independent LLM architecture
- Multi-agent system
- Intelligent task planning
- Controlled desktop automation integration
- Task execution verification
- Improved voice interaction
- Expanded web assistant capabilities

---

## ⚠️ Development Notice

RUDHRA AI is an evolving project.

Some features are experimental or under development. Local model performance depends on the available system hardware.

AI-generated responses may contain errors. Sensitive actions and desktop operations should require appropriate validation and user confirmation.

---

## 🌱 Project Philosophy

RUDHRA AI is being developed as a learning-driven engineering project focused on building practical AI systems.

The goal is to experiment, learn, build, test, and continuously improve.

**This is only the beginning of RUDHRA AI's journey.**

---

## 🔗 Project Links

- GitHub Repository: https://github.com/mehullohar07/RUDHRA-AI

---

**Developed with curiosity, creativity, and a passion for technology.**
