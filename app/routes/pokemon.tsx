import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Route } from "./+types/pokemon";
import { useSearchParams } from "react-router";
import { useState } from "react";
import { gql } from "~/__generated__/gql";
import { graphqlClient } from "~/lib/graphql-client";
import { useQuery } from "@tanstack/react-query";
import type { GetPokemonListQueryVariables } from "~/__generated__/gql/graphql";
import PokemonCard from "~/components/pokemon-card";
import PartySidebar, {
  TRAINER_ID,
  type PartyPokemon,
} from "~/components/party-sidebar";
import { useGetParty } from "~/graphql/queries/get-party";

const getPokemonListDocument = gql(`
  query GetPokemonList($page: Int, $pageSize: Int, $filter: Boolean) {
    allPokemon(page: $page, pageSize: $pageSize, filter: $filter) {
      id
      name
      nat_dex_num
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

const useGetPokemonList = (queryVariables: GetPokemonListQueryVariables) => {
  return useQuery({
    queryKey: ["pokemon-list", queryVariables],
    queryFn: async () =>
      graphqlClient.request(getPokemonListDocument, queryVariables),
  });
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokémon List" },
    { name: "description", content: "Browse all Pokémon" },
  ];
}

export default function Pokemon() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page")) || 1;
  const pageSize = Number(params.get("pageSize")) || 20;
  const filter = Boolean(params.get("filter")) || true;
  const [pageInput, setPageInput] = useState("");
  const { data, isLoading, error } = useGetPokemonList({
    page,
    pageSize,
    filter,
  });

  const { data: partyData } = useGetParty({ id: TRAINER_ID });
  const trainerParty = partyData?.trainer?.party ?? [];
  const filteredParty = trainerParty.filter(Boolean) as PartyPokemon[];

  if (error) {
    console.error("GraphQL Error:", error);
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
  }

  if (isLoading) return <div>Loading...</div>;

  if (!data?.allPokemon) return <div>No data</div>;

  const goToNextPage = () => {
    setParams({
      page: String(page + 1),
      pageSize: String(pageSize),
      filter: String(filter),
    });
  };

  const goToPreviousPage = () => {
    if (page > 1) {
      setParams({
        page: String(page - 1),
        pageSize: String(pageSize),
        filter: String(filter),
      });
    }
  };

  const goToPage = (pageNum: number) => {
    setParams({
      page: String(pageNum),
      pageSize: String(pageSize),
      filter: String(filter),
    });
  };

  const handlePageInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = Number(pageInput);
    if (pageNum >= 1 && pageNum <= totalPages) {
      goToPage(pageNum);
      setPageInput("");
    }
  };

  // Estimate total pages based on typical Pokemon count (~1025 for Gen 1-9)
  // This could be made dynamic if the API returns total count
  const totalPages = Math.ceil(1025 / pageSize);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 7; // Total number of page buttons to show
    
    if (totalPages <= maxPagesToShow) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      // Calculate range around current page
      const leftSiblingIndex = Math.max(page - 1, 2);
      const rightSiblingIndex = Math.min(page + 1, totalPages - 1);
      
      const showLeftDots = leftSiblingIndex > 2;
      const showRightDots = rightSiblingIndex < totalPages - 1;
      
      if (!showLeftDots && showRightDots) {
        // Show more pages on the left
        for (let i = 2; i <= 5; i++) {
          pages.push(i);
        }
        pages.push('...');
      } else if (showLeftDots && !showRightDots) {
        // Show more pages on the right
        pages.push('...');
        for (let i = totalPages - 4; i < totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show dots on both sides
        pages.push('...');
        for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
          pages.push(i);
        }
        pages.push('...');
      }
      
      // Always show last page
      pages.push(totalPages);
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="w-full h-full min-h-dvh flex">
      <PartySidebar />
      <div className="py-8 px-6 w-[calc(100%-100px)] h-dvh overflow-y-scroll">
        <h1 className="text-2xl text-center uppercase font-semibold">
          Pokédex
        </h1>
        <div className="flex flex-col">
          <div className="relative flex justify-between items-center mt-6 mb-6 w-full">
            <button
              onClick={goToPreviousPage}
              disabled={page <= 1}
              className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
              {pageNumbers.map((pageNum, index) => {
                if (pageNum === '...') {
                  return (
                    <span
                      key={`ellipsis-${index}`}
                      className="px-3 py-2 text-gray-500"
                    >
                      ...
                    </span>
                  );
                }
                const isCurrentPage = pageNum === page;
                return (
                  <button
                    key={pageNum}
                    onClick={() => goToPage(pageNum as number)}
                    className={`min-w-[40px] px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                      isCurrentPage
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <div className="flex items-center gap-1 ml-3 pl-3 border-l-2 border-gray-300">
                <form onSubmit={handlePageInputSubmit} className="flex items-center gap-2">
                  <label htmlFor="page-input-top" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                    Go to:
                  </label>
                  <input
                    id="page-input-top"
                    type="number"
                    min="1"
                    max={totalPages}
                    value={pageInput}
                    onChange={(e) => setPageInput(e.target.value)}
                    placeholder="#"
                    className="w-16 px-3 py-2 text-center font-medium border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-md transition-all duration-200"
                  >
                    Go
                  </button>
                </form>
              </div>
            </div>
            <button
              onClick={goToNextPage}
              disabled={page >= totalPages}
              className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {data.allPokemon.map((pokemon) => (
              <li key={pokemon?.id}>
                <PokemonCard pokemon={pokemon} trainerParty={filteredParty} />
              </li>
            ))}
          </ul>
          
          <div className="relative flex justify-between items-center mt-6 w-full">
            <button
              onClick={goToPreviousPage}
              disabled={page <= 1}
              className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
              {pageNumbers.map((pageNum, index) => {
                if (pageNum === '...') {
                  return (
                    <span
                      key={`ellipsis-${index}`}
                      className="px-3 py-2 text-gray-500"
                    >
                      ...
                    </span>
                  );
                }
                const isCurrentPage = pageNum === page;
                return (
                  <button
                    key={pageNum}
                    onClick={() => goToPage(pageNum as number)}
                    className={`min-w-[40px] px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                      isCurrentPage
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <div className="flex items-center gap-1 ml-3 pl-3 border-l-2 border-gray-300">
                <form onSubmit={handlePageInputSubmit} className="flex items-center gap-2">
                  <label htmlFor="page-input-bottom" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                    Go to:
                  </label>
                  <input
                    id="page-input-bottom"
                    type="number"
                    min="1"
                    max={totalPages}
                    value={pageInput}
                    onChange={(e) => setPageInput(e.target.value)}
                    placeholder="#"
                    className="w-16 px-3 py-2 text-center font-medium border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-md transition-all duration-200"
                  >
                    Go
                  </button>
                </form>
              </div>
            </div>
            <button
              onClick={goToNextPage}
              disabled={page >= totalPages}
              className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
