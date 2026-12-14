# RUDHRA AI - HYBRID KNOWLEDGE AGENT

import json
import os
import re

from gemini_service import (
    generate_answer,
    is_gemini_available
)

# FILE CONFIGURATION

BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

DOCUMENT_FILE = os.path.join(
    BASE_DIR,
    "knowledge.txt"
)

STORAGE_FILE = os.path.join(
    BASE_DIR,
    "knowledge.json"
)

# MODULE 1: DOCUMENT READER

def read_document(file_path):

    try:

        with open(
            file_path,
            "r",
            encoding="utf-8"
        ) as file:

            content = file.read()

        if not content.strip():

            print("Error: Document is empty!")

            return ""

        print("Document read successfully!")

        return content

    except FileNotFoundError:

        print("Error: Document not found!")

        return ""

    except OSError as error:

        print("Document reading error:", error)

        return ""

# MODULE 2: TEXT PROCESSING

def extract_information(content):

    paragraphs = re.split(
        r"\n\s*\n",
        content.strip()
    )

    information = []

    for paragraph in paragraphs:

        paragraph = paragraph.strip()

        if paragraph:

            information.append(paragraph)

    return information

# MODULE 3: KNOWLEDGE STORAGE

def store_knowledge(information):

    knowledge_data = {

        "total_records": len(information),

        "knowledge": information

    }

    try:

        with open(
            STORAGE_FILE,
            "w",
            encoding="utf-8"
        ) as file:

            json.dump(
                knowledge_data,
                file,
                indent=4,
                ensure_ascii=False
            )

        print("Knowledge stored successfully!")

        return True

    except OSError as error:

        print("Knowledge storage error:", error)

        return False

# MODULE 4: LOAD KNOWLEDGE

def load_knowledge():

    if not os.path.exists(STORAGE_FILE):

        return []

    try:

        with open(
            STORAGE_FILE,
            "r",
            encoding="utf-8"
        ) as file:

            data = json.load(file)

        if not isinstance(data, dict):

            print("Invalid knowledge storage format!")

            return []

        knowledge = data.get("knowledge", [])

        if not isinstance(knowledge, list):

            print("Invalid knowledge records!")

            return []

        return [
            item for item in knowledge
            if isinstance(item, str) and item.strip()
        ]

    except json.JSONDecodeError:

        print("Error: Invalid JSON file!")

        return []

    except OSError as error:

        print("Knowledge loading error:", error)

        return []

# MODULE 5: SEARCH TEXT PROCESSING

def process_text(text):

    words = re.findall(
        r"\b\w+\b",
        text.lower()
    )

    stop_words = {

        "is", "the", "a", "an", "what", "who",
        "where", "when", "why", "how", "for",
        "of", "in", "on", "and", "or", "to",
        "it", "this", "that", "are", "was",
        "were", "do", "does", "did", "with",
        "please", "tell", "me", "about",
        "explain", "can", "you", "give"

    }

    return set(words) - stop_words

# MODULE 6: LOCAL KNOWLEDGE RETRIEVAL

def retrieve_information(query):

    knowledge = load_knowledge()

    query_words = process_text(query)

    if not query_words or not knowledge:

        return []

    results = []

    for paragraph in knowledge:

        paragraph_words = process_text(paragraph)

        matching_words = query_words.intersection(
            paragraph_words
        )

        if matching_words:

            score = len(matching_words)

            relevance = (
                score / len(query_words)
            ) * 100

            results.append({

                "content": paragraph,

                "score": score,

                "relevance": round(relevance, 2)

            })

    results.sort(
        key=lambda item: (
            item["score"],
            item["relevance"]
        ),
        reverse=True
    )

    return results


# MODULE 7: PREPARE LOCAL CONTEXT

def prepare_context(results):

    relevant_context = []

    # Select the three highest-ranked records

    for result in results[:3]:

        relevant_context.append(
            result["content"]
        )

    return relevant_context


# MODULE 8: DISPLAY ANSWER

def display_answer(answer, results):

    print("\n")
    print("=" * 60)

    print("                 RUDHRA AI")

    print("=" * 60)

    print("\nAI RESPONSE:\n")

    print(answer)

    print("\n" + "-" * 60)

    if results:

        print("LOCAL KNOWLEDGE USED:")

        for index, result in enumerate(
            results[:3],
            start=1
        ):

            print(
                f"\n{index}. {result['content']}"
            )

            print(
                f"   Relevance: {result['relevance']}%"
            )

    else:

        print(
            "No matching local knowledge found."
        )

    print("\n" + "=" * 60)


# MODULE 9: QUESTION PROCESSING

def ask_knowledge_agent(query):

    # Search local knowledge

    results = retrieve_information(query)

    # Prepare relevant document context

    context = prepare_context(results)

    # Generate answer using Gemini

    answer = generate_answer(
        query,
        context
    )

    # Display final response

    display_answer(
        answer,
        results
    )

    return answer


# MODULE 10: MAIN PROGRAM

def main():

    print("\n")
    print("=" * 60)

    print("       RUDHRA AI - HYBRID KNOWLEDGE AGENT")

    print("=" * 60)

    # Check Gemini connection

    if not is_gemini_available():

        print("\nGemini API is not configured.")

        print("Please check your .env file and API key.")

        return

    print("\nGemini AI connection initialized.")

    # Read local document

    content = read_document(
        DOCUMENT_FILE
    )

    if content:

        # Extract document information

        information = extract_information(
            content
        )

        # Store extracted information

        store_knowledge(
            information
        )

    else:

        print(
            "\nContinuing without local document knowledge."
        )

    # User interaction

    print("\nRUDHRA AI is ready!")

    print("You can ask any question.")

    print("Type 'exit' to stop the agent.")

    while True:

        print("\n")

        query = input(
            "You: "
        ).strip()

        # Exit condition

        if query.lower() in {
            "exit",
            "quit",
            "bye"
        }:

            print("\nRUDHRA AI: Goodbye!")

            break

        # Empty query validation

        if not query:

            print(
                "Please enter a question."
            )

            continue

        # Generate response

        ask_knowledge_agent(
            query
        )

# PROGRAM EXECUTION

if __name__ == "__main__":

    main()
