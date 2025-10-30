import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { gql } from "~/__generated__/gql";
import { graphqlClient } from "~/lib/graphql-client";
import type {
  SearchPokemonListQuery,
  SearchPokemonListQueryVariables,
} from "~/__generated__/gql/graphql";

// TODO: extract fields from this and `getPokemonListDocument` into a shared fragment
const searchPokemonListDocument = gql(`
  query SearchPokemonList($name: String, $nat_dex_number: Int) {
    searchForPokemon(name: $name, nat_dex_number: $nat_dex_number) {
      id
      name
      nat_dex_num
      image
      is_default
      types {
        id
        name
      }
      dominant_color {
        light
        dark
        original
      }
    }
  }  
`);

export const useSearchPokemonList = (
  queryVariables: SearchPokemonListQueryVariables,
  options?: Partial<UseQueryOptions<SearchPokemonListQuery>>
) => {
  return useQuery({
    queryKey: ["search-pokemon-list", queryVariables],
    queryFn: async () =>
      graphqlClient.request(searchPokemonListDocument, queryVariables),
    ...options,
  });
};
