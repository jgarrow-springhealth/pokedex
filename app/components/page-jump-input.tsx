import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { memo, useState, type FormEvent } from "react";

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
          Go to page:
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
        <Button
          type="submit"
          variant="secondary"
          // className="rounded-lg bg-blue-600 hover:bg-blue-700 hover:shadow-md"
        >
          Go
        </Button>
      </form>
    </div>
  );
});

export default PageJumpInput;
