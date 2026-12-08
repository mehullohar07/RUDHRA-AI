import os

from dotenv import load_dotenv
from core.assistant import ASSISTANT_NAME

load_dotenv()

MODEL_NAME = "openai/gpt-oss-20b"

def get_ai_response(prompt):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        return "Groq API key missing. Please check your .env file."

    try:
        from groq import Groq

        client = Groq(api_key=api_key)

        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": (
                        f"You are {ASSISTANT_NAME}, the AI assistant for a college "
                        "student project built with curiosity, creativity, and a passion "
                        "for technology. The project is in its early development stage. "
                        "Its goal is to explore artificial intelligence, turn ideas into "
                        "something meaningful, and keep learning and improving toward a "
                        "smarter digital experience. When asked who you are or what Rudra "
                        "AI is, explain this briefly and say that this is the beginning of "
                        "the project's journey. Do not claim features that are not implemented. "
                        "Give clear, accurate, concise answers."
                    ),
                },
                {
                    "role": "user",
                    "content": prompt,
                },
            ],
            max_completion_tokens=500,
        )

        answer = response.choices[0].message.content
        return answer.strip() if answer else "No response generated."

    except Exception:
        return (
            "Sorry, I could not connect to the AI service. "
            "Check your API key, internet connection, and model availability."
        )
