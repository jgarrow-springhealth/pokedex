import type { Route } from "./+types/pokemon";
import { useState, useMemo, memo, useCallback, useEffect } from "react";
import { useLocation } from "react-router";
import type { SearchPokemonListQueryVariables } from "~/__generated__/gql/graphql";
import PokemonCard from "~/components/pokemon-card";
import { TRAINER_ID, type PartyPokemon } from "~/components/party-sidebar";
import { useGetParty } from "~/graphql/queries/get-party";
import { useGetPokemonList } from "~/graphql/queries/get-pokemon-list";
import { useSearchPokemonList } from "~/graphql/queries/search-pokemon-list";
import { SearchBar } from "~/components/search-bar";
import { Pagination } from "~/components/pagination";
import { usePokemonListParams } from "~/hooks/use-pokemon-list-params";
import { usePokemonList } from "~/hooks/use-pokemon-list";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokémon List" },
    { name: "description", content: "Browse all Pokémon" },
  ];
}

export const TOTAL_POKEMON_COUNT = 1025; // Gen 1-9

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
        <li key={`${pokemon?.id}-${pokemon?.name}`}>
          <PokemonCard 
            pokemon={pokemon as any} 
            trainerParty={filteredParty}
          />
        </li>
      ))}
    </ul>
  );
});

const PokemonListSkeleton = memo(function PokemonListSkeleton({
  count,
}: {
  count: number;
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      {Array.from({ length: count }).map((_, index) => (
        <li key={`skeleton-${index}`}>
          <div className="relative rounded-xl p-4 shadow-lg h-full flex flex-col items-center overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse">
            <div className="flex items-center justify-center h-32 w-32 bg-gray-300/50 rounded-full" />
            <div className="h-6 w-24 bg-gray-300/50 rounded mt-2" />
            <div className="flex gap-2 mt-2">
              <div className="w-8 h-8 bg-gray-300/50 rounded-full" />
              <div className="w-8 h-8 bg-gray-300/50 rounded-full" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
});

export default function Pokemon() {
  const { page, pageSize, searchQuery } = usePokemonListParams();
  const isSearching = !!searchQuery;

  // Determine if search query is a number (nat_dex_number) or a name
  const searchVariables: SearchPokemonListQueryVariables = useMemo(() => {
    const isNumericSearch = searchQuery && !isNaN(Number(searchQuery));
    return isNumericSearch
      ? { nat_dex_number: Number(searchQuery) }
      : { name: searchQuery };
  }, [searchQuery]);

  const { data: partyData, isLoading: isPartyLoading } = useGetParty({
    id: TRAINER_ID,
  });

  const filteredParty = useMemo(() => {
    const trainerParty = partyData?.trainer?.party ?? [];
    return trainerParty.filter(Boolean) as PartyPokemon[];
  }, [partyData]);

  const {
    data: pokemonList,
    isLoading,
    error,
    totalPages,
  } = usePokemonList(isSearching, searchVariables, page, pageSize);

  return (
    <PokemonListContent
      trainerParty={filteredParty}
      pokemonList={pokemonList}
      totalPages={totalPages}
      isLoading={isLoading}
      isPartyLoading={isPartyLoading}
      error={error}
    />
  );
}

function PokemonListContent({
  trainerParty,
  pokemonList,
  totalPages,
  isLoading,
  isPartyLoading,
  error,
}: {
  trainerParty: PartyPokemon[];
  pokemonList: any[] | undefined;
  totalPages: number;
  isLoading: boolean;
  isPartyLoading: boolean;
  error: Error | null;
}) {
  const location = useLocation();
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
  const isSearching = !!searchQuery;

  // Restore scroll position when returning from detail page
  useEffect(() => {
    // Check both location state and URL hash for scrollTo
    const stateScrollToId = (location.state as any)?.scrollToId;
    const hashScrollToId = location.hash ? location.hash.slice(1) : ''; // Remove the # prefix
    const scrollToId = hashScrollToId || stateScrollToId;
    
    if (scrollToId && !isLoading) {
      // Use setTimeout to ensure the DOM has rendered
      setTimeout(() => {
        const element = document.getElementById(scrollToId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    }
  }, [location.state, location.hash, isLoading]);

  // Handlers
  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setSearch(searchInput);
    },
    [setSearch, searchInput]
  );

  const handleClearSearch = useCallback(() => {
    setSearchInput("");
    clearSearch();
  }, [clearSearch]);

  return (
    <div className="w-full h-full min-h-dvh">
      <div className="py-8 px-6 w-full h-dvh overflow-y-scroll">
        <h1 className="text-2xl text-center uppercase font-semibold">
          Pokédex
        </h1>

        <SearchBar
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
          onClearSearch={handleClearSearch}
          searchQuery={searchQuery}
          resultsCount={pokemonList?.length ?? 0}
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
              showPageNumbers={!!pokemonList && pokemonList.length > 0}
            />
          )}

          {error ? (
            <ErrorDisplay error={error as Error} />
          ) : isLoading || isPartyLoading ? (
            <PokemonListSkeleton count={pageSize} />
          ) : !pokemonList ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No data</p>
            </div>
          ) : pokemonList.length === 0 && searchQuery ? (
            <NoResultsDisplay
              searchQuery={searchQuery}
              onClearSearch={handleClearSearch}
            />
          ) : (
            <PokemonList
              pokemonList={pokemonList}
              filteredParty={trainerParty}
            />
          )}

          {!isSearching && (
            <Pagination
              currentPage={page}
              pageSize={pageSize}
              totalPages={totalPages}
              onPageChange={goToPage}
              onPageSizeChange={setPageSize}
              onPreviousPage={goToPreviousPage}
              onNextPage={goToNextPage}
              idSuffix="bottom"
              showPageNumbers={!!pokemonList && pokemonList.length > 0}
            />
          )}
        </div>
      </div>
    </div>
  );
}
