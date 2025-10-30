import { ChevronLeft, ChevronRight } from "lucide-react";
import { memo, useMemo, useState, type FormEvent } from "react";

interface PaginationProps {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onPreviousPage: () => void;
  onNextPage: () => void;
  /** Unique ID suffix for form inputs (e.g., 'top' or 'bottom') */
  idSuffix: string;
}

function getPageNumbers(currentPage: number, totalPages: number) {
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
    const leftSiblingIndex = Math.max(currentPage - 1, 2);
    const rightSiblingIndex = Math.min(currentPage + 1, totalPages - 1);

    const showLeftDots = leftSiblingIndex > 2;
    const showRightDots = rightSiblingIndex < totalPages - 1;

    if (!showLeftDots && showRightDots) {
      // Show more pages on the left
      for (let i = 2; i <= 5; i++) {
        pages.push(i);
      }
      pages.push("...");
    } else if (showLeftDots && !showRightDots) {
      // Show more pages on the right
      pages.push("...");
      for (let i = totalPages - 4; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show dots on both sides
      pages.push("...");
      for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
        pages.push(i);
      }
      pages.push("...");
    }

    // Always show last page
    pages.push(totalPages);
  }

  return pages;
}

export const Pagination = memo(function Pagination({
  currentPage,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
  onPreviousPage,
  onNextPage,
  idSuffix,
}: PaginationProps) {
  const pageNumbers = useMemo(
    () => getPageNumbers(currentPage, totalPages),
    [currentPage, totalPages]
  );

  return (
    <div className="relative flex justify-between items-center mt-6 mb-6 w-full">
      <div className="flex items-center gap-3">
        <button
          onClick={onPreviousPage}
          disabled={currentPage <= 1}
          className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>
        <div className="flex items-center gap-2">
          <label
            htmlFor={`page-size-select-${idSuffix}`}
            className="text-sm font-medium text-gray-700 whitespace-nowrap"
          >
            Show:
          </label>
          <select
            id={`page-size-select-${idSuffix}`}
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="px-3 py-2 font-medium border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
        {pageNumbers.map((pageNum, index) => {
          if (pageNum === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="px-3 py-2 text-gray-500"
              >
                ...
              </span>
            );
          }
          const isCurrentPage = pageNum === currentPage;
          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum as number)}
              className={`min-w-[40px] px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                isCurrentPage
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm"
              }`}
            >
              {pageNum}
            </button>
          );
        })}
        <PageJumpInput
          idSuffix={idSuffix}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
      <button
        onClick={onNextPage}
        disabled={currentPage >= totalPages}
        className="flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-linear-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
      >
        Next <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
});

interface PageJumpInputProps {
  idSuffix: string;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PageJumpInput = memo(function PageJumpInput({
  idSuffix,
  totalPages,
  onPageChange,
}: PageJumpInputProps) {
  const [pageInput, setPageInput] = useState("");

  const handlePageInputSubmit = (e: FormEvent) => {
    e.preventDefault();
    const pageNum = Number(pageInput);
    if (pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
      setPageInput("");
    }
  };

  return (
    <div className="flex items-center gap-1 ml-3 pl-3 border-l-2 border-gray-300">
      <form
        onSubmit={handlePageInputSubmit}
        className="flex items-center gap-2"
      >
        <label
          htmlFor={`page-input-${idSuffix}`}
          className="text-sm font-medium text-gray-700 whitespace-nowrap"
        >
          Go to:
        </label>
        <input
          id={`page-input-${idSuffix}`}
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
  );
});
