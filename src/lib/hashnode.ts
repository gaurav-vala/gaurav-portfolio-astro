interface Query {
  query: string;
  variables?: object;
}

export async function query({ query, variables }: Query) {
  try {
    const response = await fetch("https://gql.hashnode.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      console.warn(
        "Hashnode GraphQL API returned non-JSON response. Note: Hashnode retired free GraphQL API access on May 13, 2026; requests now require a paid Hashnode Pro plan.",
      );
      return {
        data: null,
        errors: [{ message: "Hashnode API requires a paid Pro plan" }],
      };
    }

    if (!response.ok) {
      throw new Error(`Hashnode API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch from Hashnode:", error);
    return {
      data: null,
      errors: [{ message: "Failed to fetch from Hashnode" }],
    };
  }
}