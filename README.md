
# RUDHRA AI - Hybrid Knowledge Agent

## 1. Project Overview

The RUDHRA AI Hybrid Knowledge Agent is a
Python-based AI module developed as part of
RUDHRA AI, a multi-agent desktop and web
automation assistant.

It combines local knowledge retrieval with
Google Gemini AI to answer user questions.

The agent can retrieve information from local
documents and generate general-purpose answers
using Gemini.

## 2. Project Objectives

- Read and process text documents.
- Extract useful information.
- Store knowledge in JSON format.
- Retrieve relevant local information.
- Connect with Google Gemini API.
- Answer general user questions.
- Combine local context with AI-generated answers.
- Prepare for future RUDHRA Core integration.

## 3. Features

### Document Reading
Reads text documents using Python file handling.

### Text Processing
Extracts paragraphs and processes keywords.

### Knowledge Storage
Stores extracted information in JSON format.

### Local Knowledge Retrieval
Searches stored information using keyword matching.

### Gemini AI Integration
Uses Google's Gemini API to generate answers.

### Hybrid Answer Generation
Combines relevant local information with
Gemini's general knowledge.

### Error Handling
Handles missing documents, invalid JSON
and API errors.

### Secure API Configuration
Stores API credentials in an environment file.

## 4. Technologies Used

- Python
- Google Gemini API
- Google Gen AI SDK
- JSON
- Regular Expressions
- python-dotenv

## 5. Project Structure

RUDHRA_Knowledge_Agent/

    |
    |-- knowledge.py
    |
    |-- gemini_service.py
    |
    |-- knowledge.txt
    |
    |-- knowledge.json
    |
    |-- requirements.txt
    |
    |-- .env
    |
    |-- .env.example
    |
    |-- .gitignore
    |
    |-- README.md

## 6. Installation

### Step 1: Install Python

Install Python 3.10 or later.

https://www.python.org/downloads/

### Step 2: Clone Repository

    git clone https://github.com/devdanandini781/FirstProject.git

### Step 3: Open Project Folder

    cd FirstProject

### Step 4: Create Virtual Environment

    python -m venv venv

### Step 5: Activate Virtual Environment

Windows:

    venv\Scripts\activate

### Step 6: Install Dependencies

    pip install -r requirements.txt

### Step 7: Configure Gemini API

Create a .env file.

Add:

    GEMINI_API_KEY=your_api_key
    GEMINI_MODEL=gemini-2.5-flash

Replace the placeholder with your actual key.

Get an API key:

https://aistudio.google.com/

### Step 8: Run the Agent

    python knowledge.py

## 7. How It Works

1. User enters a question.
2. The Knowledge Agent processes the question.
3. Local knowledge storage is searched.
4. Relevant paragraphs are selected.
5. The relevant context is sent to Gemini.
6. Gemini generates an answer.
7. The Knowledge Agent displays the answer.

If no local information matches, Gemini
answers using its general knowledge.

## 8. Example Questions

- What is Python?
- Explain Artificial Intelligence.
- What is the capital of India?
- Who invented computers?
- Explain photosynthesis.
- Write a Java addition program.
- How does the internet work?

## 9. Current Limitations

- Local document support is currently TXT only.
- Local retrieval uses keyword matching.
- Gemini requires internet connectivity.
- Gemini API usage is subject to account limits.
- The agent is not yet integrated with RUDHRA Core.
- General answers may contain inaccuracies.

## 10. Future Enhancements

- PDF document extraction.
- DOCX document extraction.
- Multiple document support.
- Semantic search.
- Conversation memory.
- SQLite database integration.
- API development.
- RUDHRA Core integration.

## 11. Development Status

Project: RUDHRA AI

Module: Hybrid Knowledge Agent

Developer Role: Knowledge Agent Developer

Development Stage: Gemini API Integration

Status: Hybrid AI and local knowledge prototype.

## 12. Security

- API keys are stored in .env.
- .env must not be uploaded to GitHub.
- .gitignore excludes secret configuration.

## 13. Conclusion

The RUDHRA AI Hybrid Knowledge Agent combines
local knowledge storage and retrieval with
Gemini-powered general question answering.

It provides a foundation for building an
intelligent Knowledge Agent that can eventually
communicate with RUDHRA Core.

## 14. Repository

https://github.com/devdanandini781/RUDHRA_Knowledge_Agent
