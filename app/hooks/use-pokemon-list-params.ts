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
      setParams({
        page: String(updates.page ?? currentParams.page),
        pageSize: String(updates.pageSize ?? currentParams.pageSize),
        ...(updates.searchQuery !== undefined && { search: updates.searchQuery }),
      });
    },
    [currentParams, setParams]
  );

  const goToPage = useCallback(
    (page: number) => {
      updateParams({ page });
    },
    [updateParams]
  );

  const goToNextPage = useCallback(() => {
    updateParams({ page: currentParams.page + 1 });
  }, [updateParams, currentParams.page]);

  const goToPreviousPage = useCallback(() => {
    if (currentParams.page > 1) {
      updateParams({ page: currentParams.page - 1 });
    }
  }, [updateParams, currentParams.page]);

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
