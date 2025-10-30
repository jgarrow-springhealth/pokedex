import type { Route } from "./+types/pokemon";
import { useState, useMemo, memo } from "react";
import type { SearchPokemonListQueryVariables } from "~/__generated__/gql/graphql";
import PokemonCard from "~/components/pokemon-card";
import PartySidebar, {
  TRAINER_ID,
  type PartyPokemon,
} from "~/components/party-sidebar";
import { useGetParty } from "~/graphql/queries/get-party";
import { useGetPokemonList } from "~/graphql/queries/get-pokemon-list";
import { useSearchPokemonList } from "~/graphql/queries/search-pokemon-list";
import { SearchBar } from "~/components/search-bar";
import { Pagination } from "~/components/pagination";
import { usePokemonListParams } from "~/hooks/use-pokemon-list-params";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokémon List" },
    { name: "description", content: "Browse all Pokémon" },
  ];
}

const TOTAL_POKEMON_COUNT = 1025; // Gen 1-9

const ErrorDisplay = memo(function ErrorDisplay({ error }: { error: Error }) {
  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Error Loading Pokemon</h2>
      <p className="text-red-600">{error?.message}</p>
      <details className="mt-4">
        <summary className="cursor-pointer">Error Details</summary>
        <pre className="mt-2 p-4 bg-gray-100 rounded overflow-auto">
          {JSON.stringify(error, null, 2)}
        </pre>
      </details>
    </div>
  );
});

const NoResultsDisplay = memo(function NoResultsDisplay({
  searchQuery,
  onClearSearch,
}: {
  searchQuery: string;
  onClearSearch: () => void;
}) {
  return (
    <div className="text-center py-12">
      <p className="text-xl text-gray-600">
        No Pokémon found matching "{searchQuery}"
      </p>
      <button
        onClick={onClearSearch}
        className="mt-4 px-6 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-200"
      >
        Clear Search
      </button>
    </div>
  );
});

const PokemonList = memo(function PokemonList({
  pokemonList,
  filteredParty,
}: {
  pokemonList: any[];
  filteredParty: PartyPokemon[];
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      {pokemonList.map((pokemon) => (
        <li key={pokemon?.id}>
          <PokemonCard pokemon={pokemon as any} trainerParty={filteredParty} />
        </li>
      ))}
    </ul>
  );
});

const usePokemonList = (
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

export default function Pokemon() {
  const {
    page,
    pageSize,
    searchQuery,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    setPageSize,
    setSearch,
    clearSearch,
  } = usePokemonListParams();

  const [searchInput, setSearchInput] = useState(searchQuery);

  // Determine if we're in search mode
  const isSearching = !!searchQuery;

  // Determine if search query is a number (nat_dex_number) or a name
  const searchVariables: SearchPokemonListQueryVariables = useMemo(() => {
    const isNumericSearch = searchQuery && !isNaN(Number(searchQuery));
    return isNumericSearch
      ? { nat_dex_number: Number(searchQuery) }
      : { name: searchQuery };
  }, [searchQuery]);

  // Query hooks
  // const {
  //   data: searchData,
  //   isLoading: isSearchLoading,
  //   error: searchError,
  // } = useSearchPokemonList(searchVariables, { enabled: isSearching });

  // const {
  //   data: listData,
  //   isLoading: isListLoading,
  //   error: listError,
  // } = useGetPokemonList(
  //   {
  //     page,
  //     pageSize,
  //   },
  //   { enabled: !isSearching }
  // );
  const { data: partyData } = useGetParty({ id: TRAINER_ID });

  // Determine which data to use based on whether we're searching
  // const isLoading = isSearching ? isSearchLoading : isListLoading;
  // const error = isSearching ? searchError : listError;

  // Process party data
  const filteredParty = useMemo(() => {
    const trainerParty = partyData?.trainer?.party ?? [];
    return trainerParty.filter(Boolean) as PartyPokemon[];
  }, [partyData]);

  // Get pokemon list based on whether we're searching or paginating
  const {
    data: pokemonList,
    isLoading,
    error,
    totalPages,
  } = usePokemonList(isSearching, searchVariables, page, pageSize);

  // Handlers
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  const handleClearSearch = () => {
    setSearchInput("");
    clearSearch();
  };

  // Early returns for loading and error states
  if (error) {
    return <ErrorDisplay error={error as Error} />;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!pokemonList) {
    return <div>No data</div>;
  }

  return (
    <div className="w-full h-full min-h-dvh flex">
      <PartySidebar />
      <div className="py-8 px-6 w-[calc(100%-100px)] h-dvh overflow-y-scroll">
        <h1 className="text-2xl text-center uppercase font-semibold">
          Pokédex
        </h1>

        <SearchBar
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
          onClearSearch={handleClearSearch}
          searchQuery={searchQuery}
          resultsCount={pokemonList.length}
        />

        <div className="flex flex-col">
          {!isSearching && (
            <Pagination
              currentPage={page}
              pageSize={pageSize}
              totalPages={totalPages}
              onPageChange={goToPage}
              onPageSizeChange={setPageSize}
              onPreviousPage={goToPreviousPage}
              onNextPage={goToNextPage}
              idSuffix="top"
            />
          )}

          {pokemonList.length === 0 && searchQuery ? (
            <NoResultsDisplay
              searchQuery={searchQuery}
              onClearSearch={handleClearSearch}
            />
          ) : (
            <PokemonList
              pokemonList={pokemonList}
              filteredParty={filteredParty}
            />
          )}

          {!isSearching && pokemonList.length > 0 && (
            <Pagination
              currentPage={page}
              pageSize={pageSize}
              totalPages={totalPages}
              onPageChange={goToPage}
              onPageSizeChange={setPageSize}
              onPreviousPage={goToPreviousPage}
              onNextPage={goToNextPage}
              idSuffix="bottom"
            />
          )}
        </div>
      </div>
    </div>
  );
}
