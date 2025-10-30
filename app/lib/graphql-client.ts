import { GraphQLClient } from 'graphql-request';

// Update this URL to match your GraphQL API endpoint
// NOTE: This should match the schema URL in codegen.ts
const GRAPHQL_ENDPOINT = 'http://localhost:4000';

/**
 * GraphQL client instance configured with the API endpoint.
 * You can add custom headers, authentication, etc. here.
 */
export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT, {
  // Optional: Add custom headers
  headers: {
    // Example: 'Authorization': 'Bearer YOUR_TOKEN',
  },
  
  // Optional: Configure request options
  // credentials: 'include',
  // mode: 'cors',
});

/**
 * Create a client with custom configuration (e.g., for authenticated requests)
 */
export function createGraphQLClient(options?: {
  headers?: Record<string, string>;
}) {
  return new GraphQLClient(GRAPHQL_ENDPOINT, {
    headers: {
      ...options?.headers,
    },
  });
}

