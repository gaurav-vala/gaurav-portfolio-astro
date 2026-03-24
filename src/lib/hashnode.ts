interface Query {
    query: string;
    variables?: object;
}

export async function query({ query, variables }: Query) {
    try {
        const response = await fetch('https://gql.hashnode.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query,
                variables,
            }),
        });

        if (!response.ok) {
            throw new Error(`Hashnode API error: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch from Hashnode:', error);
        return { data: null, errors: [{ message: 'Failed to fetch from Hashnode' }] };
    }
}