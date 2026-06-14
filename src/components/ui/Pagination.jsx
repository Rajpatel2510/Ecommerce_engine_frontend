import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "./IconButton";

export function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3">
      <p className="text-sm text-slate-500">
        Page <span className="font-semibold text-slate-900">{page}</span> of{" "}
        <span className="font-semibold text-slate-900">{pageCount}</span>
      </p>
      <div className="flex items-center gap-2">
        <IconButton
          icon={ChevronLeft}
          label="Previous page"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="disabled:cursor-not-allowed disabled:opacity-50"
        />
        <IconButton
          icon={ChevronRight}
          label="Next page"
          disabled={page === pageCount}
          onClick={() => onPageChange(page + 1)}
          className="disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
    </div>
  );
}
