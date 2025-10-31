import type { SearchPokemonListQueryVariables } from "~/__generated__/gql/graphql";
import { useGetPokemonList } from "~/graphql/queries/get-pokemon-list";
import { useSearchPokemonList } from "~/graphql/queries/search-pokemon-list";
import { TOTAL_POKEMON_COUNT } from "~/routes/pokemon";

export const usePokemonList = (
  isSearching: boolean,
  searchVariables: SearchPokemonListQueryVariables,
  page: number,
  pageSize: number
) => {
  const {
    data: searchData,
    isLoading: isSearchLoading,
    error: searchError,
  } = useSearchPokemonList(searchVariables, { enabled: isSearching });

  const {
    data: listData,
    isLoading: isListLoading,
    error: listError,
  } = useGetPokemonList(
    {
      page,
      pageSize,
    },
    { enabled: !isSearching }
  );

  const totalNumPokemon =
    isSearching && searchData?.searchForPokemon
      ? searchData?.searchForPokemon?.length
      : TOTAL_POKEMON_COUNT;

  return {
    isLoading: isSearching ? isSearchLoading : isListLoading,
    error: isSearching ? searchError : listError,
    data: isSearching
      ? searchData?.searchForPokemon || []
      : listData?.allPokemon || [],
    totalPages: Math.ceil(totalNumPokemon / pageSize),
  };
};
