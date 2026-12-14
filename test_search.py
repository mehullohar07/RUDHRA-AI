from tavily import TavilyClient

try:
    client = TavilyClient()

    response = client.search(
        query="What is Machine Learning?",
        max_results=5
    )

    print("\nSEARCH SUCCESSFULL!")

    for item in response["results"]:
        print("\nTitle:", item["title"])
        print("URl:", item["url"])
        print("Content:", item["content"])

except Exception as e:
    print("Search failed:", type(e).__name__, e)
