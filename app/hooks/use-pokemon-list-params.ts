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
        // Preserve all existing params, then apply updates
        const newParams = new URLSearchParams(prev);
        
        // Only update the params that are explicitly provided
        if (updates.page !== undefined) {
          newParams.set("page", String(updates.page));
        }
        
        if (updates.pageSize !== undefined) {
          newParams.set("pageSize", String(updates.pageSize));
        }
        
        if (updates.searchQuery !== undefined) {
          if (updates.searchQuery) {
            newParams.set("search", updates.searchQuery);
          } else {
            newParams.delete("search");
          }
        }
        
        return newParams;
      }, { preventScrollReset: true });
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
      const newParams = new URLSearchParams(prev);
      newParams.set("page", String(currentPage + 1));
      return newParams;
    }, { preventScrollReset: true });
  }, [setParams]);

  const goToPreviousPage = useCallback(() => {
    setParams((prev) => {
      const currentPage = Number(prev.get("page")) || 1;
      const newParams = new URLSearchParams(prev);
      if (currentPage > 1) {
        newParams.set("page", String(currentPage - 1));
      }
      return newParams;
    }, { preventScrollReset: true });
  }, [setParams]);

  const setPageSize = useCallback(
    (pageSize: number) => {
      updateParams({ pageSize }); // Keep current page when changing page size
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
