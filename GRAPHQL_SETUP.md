# GraphQL Setup Guide

This project is configured with GraphQL Code Generator (client preset), graphql-request, and React Query for type-safe GraphQL operations.

## 🚀 Quick Start

### 1. Generate Types

Run codegen to generate TypeScript types from your GraphQL schema:

```bash
npm run codegen
```

Or run in watch mode for automatic regeneration:

```bash
npm run codegen:watch
```

### 2. Write Your First Query

Create a GraphQL query in any component:

```typescript
import { gql } from '~/__generated__/gql';

const getPokemonDocument = gql(`
  query GetPokemon($id: Int!) {
    pokemon_v2_pokemon_by_pk(id: $id) {
      id
      name
      height
      weight
    }
  }
`);
```

> Note: We're using `gql` instead of `graphql` because we configured `gqlTagName: "gql"` in `codegen.ts`

### 3. Create a Custom Hook

Use React Query with the generated types:

```typescript
import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from '~/lib/graphql-client';

export function usePokemon(id: number) {
  return useQuery({
    queryKey: ['pokemon', id],
    queryFn: () => graphqlClient.request(getPokemonDocument, { id }),
  });
}
```

### 4. Use in Your Component

```typescript
export function PokemonPage() {
  const { data, isLoading, error } = usePokemon(1);
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{data?.pokemon_v2_pokemon_by_pk?.name}</div>;
}
```

## 📁 File Structure

```
app/
├── __generated__/          # Generated GraphQL types (auto-generated)
│   └── gql/
│       ├── graphql.ts     # All GraphQL types
│       ├── gql.ts        # Document node creator
│       └── fragment-masking.ts
├── lib/
│   ├── graphql-client.ts  # GraphQL client configuration
│   ├── query-provider.tsx # React Query provider
│   └── example-usage.tsx  # Usage examples
codegen.ts                 # GraphQL Code Generator config
```

## ⚙️ Configuration

### GraphQL Endpoint

Update your GraphQL endpoint in two places:

1. **codegen.ts** - For type generation:
```typescript
schema: 'https://your-api.com/graphql'
```

2. **app/lib/graphql-client.ts** - For runtime requests:
```typescript
const GRAPHQL_ENDPOINT = 'https://your-api.com/graphql';
```

### Authentication

Add authentication headers in `app/lib/graphql-client.ts`:

```typescript
export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT, {
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN',
  },
});
```

Or create dynamic clients:

```typescript
const client = createGraphQLClient({
  headers: { 'Authorization': `Bearer ${token}` }
});
```

## 🔧 Advanced Usage

### Fragments

Use fragments for reusable component types:

```typescript
const PokemonFragment = gql(`
  fragment PokemonInfo on pokemon_v2_pokemon {
    id
    name
    height
    weight
  }
`);

const getPokemonDocument = gql(`
  query GetPokemon($id: Int!) {
    pokemon_v2_pokemon_by_pk(id: $id) {
      ...PokemonInfo
    }
  }
`);
```

### Mutations

```typescript
const updatePokemonDocument = gql(`
  mutation UpdatePokemon($id: Int!, $name: String!) {
    update_pokemon_v2_pokemon_by_pk(
      pk_columns: { id: $id }
      _set: { name: $name }
    ) {
      id
      name
    }
  }
`);

export function useUpdatePokemon() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (vars) => graphqlClient.request(updatePokemonDocument, vars),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pokemon'] });
    },
  });
}
```

### Optimistic Updates

```typescript
const { mutate } = useUpdatePokemon();

mutate(
  { id: 1, name: 'New Name' },
  {
    onMutate: async (newData) => {
      await queryClient.cancelQueries({ queryKey: ['pokemon', newData.id] });
      
      const previous = queryClient.getQueryData(['pokemon', newData.id]);
      
      queryClient.setQueryData(['pokemon', newData.id], (old) => ({
        ...old,
        pokemon_v2_pokemon_by_pk: {
          ...old?.pokemon_v2_pokemon_by_pk,
          name: newData.name,
        },
      }));
      
      return { previous };
    },
    onError: (err, newData, context) => {
      queryClient.setQueryData(['pokemon', newData.id], context?.previous);
    },
  }
);
```

## 🛠️ Troubleshooting

### "Cannot find module '~/__generated__/gql'"

Run `npm run codegen` to generate the types first.

### "No operations found"

Make sure you have GraphQL operations (queries/mutations) in your `.ts` or `.tsx` files under the `app/` directory.

### Schema errors

Verify your GraphQL endpoint is correct and accessible in `codegen.ts`.

## 📚 Resources

- [GraphQL Code Generator Client Preset](https://the-guild.dev/graphql/codegen/plugins/presets/preset-client)
- [TanStack Query (React Query)](https://tanstack.com/query/latest)
- [graphql-request](https://github.com/jasonkuhrt/graphql-request)

## 🔄 Workflow

1. Write GraphQL operations in your components
2. Run `npm run codegen` (or use watch mode)
3. Import and use the generated types
4. Enjoy full type safety! 🎉

