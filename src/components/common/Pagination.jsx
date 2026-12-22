import { ChevronLeft, ChevronRight } from "lucide-react";
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems
}) => {
  if (totalPages <= 1) return null;
  return <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E8E3F2] text-sm">
      <span className="text-[#77718A] tabular-nums">
        Page {currentPage} of {totalPages}
        {typeof totalItems === "number" ? ` \xB7 ${totalItems} total` : ""}
      </span>
      <div className="flex items-center gap-2">
        <button
    type="button"
    onClick={() => onPageChange(Math.max(1, currentPage - 1))}
    disabled={currentPage === 1}
    className="glass-btn inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[#292344] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
  >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>
        <button
    type="button"
    onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
    disabled={currentPage === totalPages}
    className="glass-btn inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[#292344] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
  >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>;
};
export {
  Pagination
};
