import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { gql } from "~/__generated__/gql";
import { graphqlClient } from "~/lib/graphql-client";
import type {
  GetPokemonListQuery,
  GetPokemonListQueryVariables,
} from "~/__generated__/gql/graphql";

const getPokemonListDocument = gql(`
  query GetPokemonList($page: Int, $pageSize: Int, $filter: Boolean) {
    allPokemon(page: $page, pageSize: $pageSize, filter: $filter) {
      id
      name
      nat_dex_num
      image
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

export const useGetPokemonList = (
  queryVariables: GetPokemonListQueryVariables,
  options?: Partial<UseQueryOptions<GetPokemonListQuery>>
) => {
  return useQuery({
    queryKey: ["pokemon-list", queryVariables],
    queryFn: async () =>
      graphqlClient.request(getPokemonListDocument, queryVariables),
    ...options,
  });
};
