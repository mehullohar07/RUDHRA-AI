from tavily import TavilyClient
import json 


def search_web(query, max_results=5):
    """
    Search the web and return structured research results.
    """

    if not query.strip():
        raise ValueError("Search query cannot be empty.")

    try:
        client = TavilyClient()

        response = client.search(
            query=query,
            max_results=max_results
        )

        research_results = []

        for result in response.get("results", []):
            research_results.append({
                "title": result.get("title", ""),
                "url": result.get("url", ""),
                "snippet":result.get("content", "")
            })

            return{
                "status": "success",
                "query": query,
                "total_results": len(research_results),
                "results": research_results
            }

    except Exception as error:
        return{
            "status": "error",
            "query": query,
            "message": str(error),
            "total_results": 0,
            "results": []
        }

def main():

    print("\n===== RUDHRA AI RESEARCH AGENT =====")

    query = input("\nEnter your research query: ")

    data = search_web(query)

    print("\n===== RESEARCH RESULTS =====\n")

    print(json.dumps(
        data,
        indent=4,
        ensure_ascii=False
    ))

if __name__== "__main__":
    main()

