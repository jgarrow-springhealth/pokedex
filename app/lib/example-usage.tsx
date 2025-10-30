/**
 * EXAMPLE USAGE FILE
 *
 * This file demonstrates how to use GraphQL Code Generator with the client preset
 * and React Query to make type-safe GraphQL requests.
 *
 * IMPORTANT: Before using this, you need to:
 * 1. Run `npm run codegen` to generate types from your GraphQL schema
 * 2. Write your GraphQL queries/mutations in your components
 * 3. Run codegen again to generate the typed document nodes
 *
 * The generated code will be in `app/gql/` directory.
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { graphqlClient } from "./graphql-client";
// After running codegen, you'll import from the generated files:
// import { gql } from '~/__generated__/gql';
// import type { GetPokemonQuery, GetPokemonQueryVariables } from '~/__generated__/gql/graphql';

/**
 * STEP 1: Define your GraphQL operations using the `gql` function
 *
 * The graphql-codegen client preset will automatically generate types for these operations.
 * The `gql` function is imported from the generated code (~/__generated__/gql).
 * 
 * Note: We're using `gql` instead of `graphql` because we configured gqlTagName: "gql" in codegen.ts
 */

// Example Query - Uncomment after running codegen:
/*
const getPokemonDocument = gql(`
  query GetPokemon($id: Int!) {
    pokemon_v2_pokemon_by_pk(id: $id) {
      id
      name
      height
      weight
      pokemon_v2_pokemontypes {
        pokemon_v2_type {
          name
        }
      }
    }
  }
`);
*/

/**
 * STEP 2: Create custom hooks using React Query
 *
 * These hooks will be fully type-safe thanks to the generated types.
 */

// Example Hook - Uncomment after running codegen:
/*
export function usePokemon(id: number) {
  return useQuery({
    queryKey: ['pokemon', id],
    queryFn: async () => {
      // The request function is fully typed!
      return graphqlClient.request(getPokemonDocument, { id });
    },
    enabled: !!id, // Only run the query if we have an id
  });
}
*/

/**
 * STEP 3: Use the hook in your components
 */

// Example Component - Uncomment after running codegen:
/*
export function PokemonDetails({ pokemonId }: { pokemonId: number }) {
  const { data, isLoading, error } = usePokemon(pokemonId);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data?.pokemon_v2_pokemon_by_pk) return <div>Pokemon not found</div>;

  const pokemon = data.pokemon_v2_pokemon_by_pk;

  return (
    <div>
      <h1>{pokemon.name}</h1>
      <p>Height: {pokemon.height}</p>
      <p>Weight: {pokemon.weight}</p>
      <div>
        Types: {pokemon.pokemon_v2_pokemontypes.map(t => 
          t.pokemon_v2_type?.name
        ).join(', ')}
      </div>
    </div>
  );
}
*/

/**
 * EXAMPLE: Mutations
 */

// Example Mutation - Uncomment and adapt to your schema:
/*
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
    mutationFn: async (variables: { id: number; name: string }) => {
      return graphqlClient.request(updatePokemonDocument, variables);
    },
    onSuccess: (data, variables) => {
      // Invalidate and refetch pokemon queries
      queryClient.invalidateQueries({ queryKey: ['pokemon', variables.id] });
    },
  });
}
*/

/**
 * EXAMPLE: Using fragments for reusable type-safe components
 */

// Example Fragment - Uncomment after running codegen:
/*
const PokemonBasicInfoFragment = gql(`
  fragment PokemonBasicInfo on pokemon_v2_pokemon {
    id
    name
    height
    weight
  }
`);

const getPokemonWithFragmentDocument = gql(`
  query GetPokemonWithFragment($id: Int!) {
    pokemon_v2_pokemon_by_pk(id: $id) {
      ...PokemonBasicInfo
      pokemon_v2_pokemontypes {
        pokemon_v2_type {
          name
        }
      }
    }
  }
`);
*/

/**
 * QUICK START GUIDE:
 *
 * 1. Update the `schema` field in codegen.ts to point to your GraphQL API
 * 2. Run `npm run codegen` to generate initial types
 * 3. Create your first query in a component file:
 *
 *    import { gql } from '~/__generated__/gql';
 *    import { graphqlClient } from '~/lib/graphql-client';
 *
 *    const getDataDocument = gql(`
 *      query GetData {
 *        your_query_here {
 *          id
 *          name
 *        }
 *      }
 *    `);
 *
 * 4. Run `npm run codegen` again to generate types for your query
 * 5. Use the query with React Query:
 *
 *    const { data } = useQuery({
 *      queryKey: ['data'],
 *      queryFn: () => graphqlClient.request(getDataDocument)
 *    });
 *
 * 6. For development, run `npm run codegen:watch` to automatically regenerate
 *    types when you add/modify queries
 */

export {};
