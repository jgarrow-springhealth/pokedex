import { useSearchParams } from "react-router";
import { useCallback, useMemo } from "react";

export interface PokemonListParams {
  page: number;
  pageSize: number;
  searchQuery: string;
}

export function usePokemonListParams() {
  const [params, setParams] = useSearchParams();

  const currentParams: PokemonListParams = useMemo(
    () => ({
      page: Number(params.get("page")) || 1,
      pageSize: Number(params.get("pageSize")) || 20,
      searchQuery: params.get("search") || "",
    }),
    [params]
  );

  const updateParams = useCallback(
    (updates: Partial<PokemonListParams>) => {
      setParams((prev) => {
        const currentPage = Number(prev.get("page")) || 1;
        const currentPageSize = Number(prev.get("pageSize")) || 20;
        
        return {
          page: String(updates.page ?? currentPage),
          pageSize: String(updates.pageSize ?? currentPageSize),
          ...(updates.searchQuery !== undefined && { search: updates.searchQuery }),
        };
      });
    },
    [setParams]
  );

  const goToPage = useCallback(
    (page: number) => {
      updateParams({ page });
    },
    [updateParams]
  );

  const goToNextPage = useCallback(() => {
    setParams((prev) => {
      const currentPage = Number(prev.get("page")) || 1;
      return {
        ...Object.fromEntries(prev.entries()),
        page: String(currentPage + 1),
      };
    });
  }, [setParams]);

  const goToPreviousPage = useCallback(() => {
    setParams((prev) => {
      const currentPage = Number(prev.get("page")) || 1;
      if (currentPage > 1) {
        return {
          ...Object.fromEntries(prev.entries()),
          page: String(currentPage - 1),
        };
      }
      return Object.fromEntries(prev.entries());
    });
  }, [setParams]);

  const setPageSize = useCallback(
    (pageSize: number) => {
      updateParams({ page: 1, pageSize }); // Reset to page 1 when changing page size
    },
    [updateParams]
  );

  const setSearch = useCallback(
    (searchQuery: string) => {
      updateParams({ page: 1, searchQuery }); // Reset to page 1 when searching
    },
    [updateParams]
  );

  const clearSearch = useCallback(() => {
    updateParams({ searchQuery: "" });
  }, [updateParams]);

  return {
    ...currentParams,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    setPageSize,
    setSearch,
    clearSearch,
  };
}
