import { getBookCoverUrl } from "../../books/api/bookRepository";

import type { LibraryEntry } from "../model/types";

interface LibraryBookCardProps {
  entry: LibraryEntry;

  isRemoving?: boolean;

  onEdit: (entry: LibraryEntry) => void;

  onRemove: (entry: LibraryEntry) => void;
}

export function LibraryBookCard({
  entry,
  isRemoving = false,
  onEdit,
  onRemove,
}: LibraryBookCardProps) {
  const cover = getBookCoverUrl(entry.coverId);

  const statusLabel =
    entry.status === "want-to-read"
      ? "Want to read"
      : entry.status === "reading"
        ? "Reading"
        : "Finished";

  return (
    <article className="card h-100 shadow-sm">
      {cover ? (
        <img
          src={cover}
          alt={entry.title}
          className="card-img-top book-cover"
        />
      ) : (
        <div className="book-cover-placeholder">No cover</div>
      )}

      <div className="card-body d-flex flex-column">
        <h2 className="h5">{entry.title}</h2>

        <p className="mb-2">
          <strong>Status:</strong> {statusLabel}
        </p>

        <p className="mb-2">
          <strong>Rating:</strong> {entry.rating}/5
        </p>

        {entry.note && <p className="text-secondary">{entry.note}</p>}

        <div className="d-flex gap-2 mt-auto">
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            disabled={isRemoving}
            onClick={() => onEdit(entry)}
          >
            Edit
          </button>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            disabled={isRemoving}
            onClick={() => onRemove(entry)}
          >
            {isRemoving ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>
    </article>
  );
}
