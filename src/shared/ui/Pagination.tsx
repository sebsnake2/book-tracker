interface PaginationProps {
  page: number;
  totalPages: number;
  disabled?: boolean;

  onChange: (page: number) => void;
}

export function Pagination({
  page,
  totalPages,
  disabled = false,
  onChange,
}: PaginationProps) {
  return (
    <div className="d-flex justify-content-between align-items-center mt-4">
      <button
        type="button"
        className="btn btn-outline-primary"
        disabled={disabled || page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        className="btn btn-outline-primary"
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
