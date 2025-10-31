import { Search, X } from "lucide-react";
import { memo } from "react";
import { Button } from "~/components/ui/button";

interface SearchBarProps {
  searchInput: string;
  onSearchInputChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onClearSearch: () => void;
  searchQuery: string;
  resultsCount: number;
}

export const SearchBar = memo(function SearchBar({
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
  onClearSearch,
  searchQuery,
  resultsCount,
}: SearchBarProps) {
  return (
    <div className="max-w-2xl mx-auto mt-6">
      <form onSubmit={onSearchSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Search by name or Pokédex number..."
            className="w-full pl-12 pr-20 py-3 text-lg border-2 border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
          {searchInput && (
            <Button
              type="button"
              onClick={onClearSearch}
              // className="absolute right-16 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
              className="absolute right-16 top-1/2 -translate-y-1/2"
              variant="ghost"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </Button>
          )}
          <Button
            type="submit"
            // className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-200"
            className="absolute right-2 top-1/2 -translate-y-1/2"
            variant="default"
          >
            Search
          </Button>
        </div>
      </form>
      {searchQuery && (
        <div className="mt-3 text-center text-sm text-gray-600">
          Showing results for:{" "}
          <span className="font-semibold">{searchQuery}</span>
          {resultsCount === 0 && (
            <span className="ml-2 text-red-600">(No matches found)</span>
          )}
        </div>
      )}
    </div>
  );
});
