import os
import json
import urllib.request

from dotenv import load_dotenv
from core.assistant import ASSISTANT_NAME

load_dotenv()

#Provider Configuration
LLM_PROVIDER = os.getenv("RUDHRA_LLM_PROVIDER", "ollama").lower()

OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen3:1.7b")

GROQ_MODEL = "openai/gpt-oss-20b"
GROQ_FALLBACK_ENABLED = (os.getenv("GROQ_FALLBACK_ENABLED", "false").lower() == "true")

def get_system_prompt():
    return(
         f"You are {ASSISTANT_NAME}, the AI assistant for a college "
        "student project built with curiosity, creativity, and a passion "
        "for technology. The project is in its early development stage. "
        "Its goal is to explore artificial intelligence, turn ideas into "
        "something meaningful, and keep learning and improving toward a "
        "smarter digital experience. When asked who you are or what Rudra "
        "AI is, explain this briefly and say that this is the beginning of "
        "the project's journey. Do not claim features that are not implemented. "
        "Give clear, accurate, concise answers."
    )

def get_ollama_response(prompt):
    url =f"{OLLAMA_BASE_URL.rstrip('/')}/api/chat"

    payload = {
        "model": OLLAMA_MODEL,
        "messages": [
            {"role": "system", "content": get_system_prompt()},
            {"role": "user", "content": prompt}
        ],
        "stream": False,
        "think": False,
        "options": {
            "num_predict": 500
        }
    }

    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    with urllib.request.urlopen(request, timeout=120) as response:
        result = json.loads(response.read().decode("utf-8"))

    answer = result.get("message", {}).get("content", "")

    return answer.strip() if answer else "I'm sorry, I couldn't generate a response. Please try again."

def get_groq_response(prompt):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("Groq API key missing.")

    from groq import Groq

    client = Groq(api_key=api_key)

    response = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[
            {"role": "system", "content": get_system_prompt()},
            {"role": "user", "content": prompt}
        ],
        max_completion_tokens=500
    )

    answer = response.choices[0].message.content

    return answer.strip() if answer else "No response generated."

def get_ai_response(prompt):
    try:
        if LLM_PROVIDER == "ollama":
            try:
                return get_ollama_response(prompt)

            except Exception:
                if GROQ_FALLBACK_ENABLED:
                    return get_groq_response(prompt)

                return (
                    "Local AI service is unavailable. "
                    "Check whether Ollama is running and the model is installed."
                )

        elif LLM_PROVIDER == "groq":
            return get_groq_response(prompt)

        else:
           return (
                f"Invalid LLM provider: {LLM_PROVIDER}. "
                "Use 'ollama' or 'groq' in your .env file."
            )

    except Exception:
        return (
            "Sorry, I could not connect to the AI service. "
            "Check your provider configuration and service availability."
        )