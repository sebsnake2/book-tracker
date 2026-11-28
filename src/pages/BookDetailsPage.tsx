import { useState } from "react";

import { useQueries } from "@tanstack/react-query";

import { Link, useParams } from "react-router";

import { getBookCoverUrl } from "../features/books/api/bookRepository";

import { useBookQuery } from "../features/books/hooks/useBookQuery";

import { authorQueryOptions } from "../features/authors/hooks/useAuthorQuery";

import { LibraryEntryDialog } from "../features/library/ui/LibraryEntryDialog";

import { useLibraryStore } from "../features/library/model/library.store";

import { ErrorState } from "../shared/ui/ErrorState";
import { FeedbackAlert } from "../shared/ui/FeedbackAlert";
import { LoadingState } from "../shared/ui/LoadingState";

export function BookDetailsPage() {
  const { workId = "" } = useParams();

  const [dialogOpen, setDialogOpen] = useState(false);

  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const bookQuery = useBookQuery(workId);

  const entry = useLibraryStore((state) =>
    state.entries.find((item) => item.bookId === workId),
  );

  const isLibraryHydrated = useLibraryStore((state) => state.isHydrated);

  const authorQueries = useQueries({
    queries: (bookQuery.data?.authorIds ?? [])
      .slice(0, 5)
      .map(authorQueryOptions),
  });

  if (bookQuery.isPending) {
    return (
      <main className="container py-5">
        <LoadingState text="Loading book..." />
      </main>
    );
  }

  if (bookQuery.isError) {
    return (
      <main className="container py-5">
        <ErrorState
          message={bookQuery.error.message}
          onRetry={() => {
            void bookQuery.refetch();
          }}
        />
      </main>
    );
  }

  const book = bookQuery.data;

  const cover = getBookCoverUrl(book.coverId, "L");

  return (
    <main className="container py-5">
      <Link to="/books" className="btn btn-outline-secondary btn-sm mb-4">
        ← Back to Books
      </Link>

      {successMessage && (
        <FeedbackAlert
          variant="success"
          message={successMessage}
          onClose={() => setSuccessMessage(null)}
        />
      )}

      <div className="row g-5">
        <div className="col-md-4">
          {cover ? (
            <img
              src={cover}
              alt={book.title}
              className="img-fluid rounded shadow-sm"
            />
          ) : (
            <div className="book-cover-placeholder large">No cover</div>
          )}
        </div>

        <div className="col-md-8">
          <h1 className="mb-3">{book.title}</h1>

          <h2 className="h5">Authors</h2>

          <div className="mb-4">
            {authorQueries.length === 0 && (
              <span className="text-secondary">Unknown</span>
            )}

            {authorQueries.map((query, index) => {
              const authorId = book.authorIds[index];

              return (
                <div key={authorId}>
                  {query.data ? (
                    <Link to={`/authors/${authorId}`}>{query.data.name}</Link>
                  ) : query.isError ? (
                    <span className="text-danger">Failed to load author.</span>
                  ) : (
                    <span className="text-secondary">Loading author...</span>
                  )}
                </div>
              );
            })}
          </div>

          <h2 className="h5">Description</h2>

          <p className="text-secondary">
            {book.description || "No description available."}
          </p>

          {book.subjects.length > 0 && (
            <>
              <h2 className="h5 mt-4">Subjects</h2>

              <div className="d-flex flex-wrap gap-2">
                {book.subjects.slice(0, 12).map((subject) => (
                  <span key={subject} className="badge text-bg-secondary">
                    {subject}
                  </span>
                ))}
              </div>
            </>
          )}

          <button
            type="button"
            className="btn btn-primary mt-4"
            disabled={!isLibraryHydrated}
            onClick={() => {
              setSuccessMessage(null);

              setDialogOpen(true);
            }}
          >
            {!isLibraryHydrated
              ? "Loading library..."
              : entry
                ? "Edit My Library entry"
                : "Add to My Library"}
          </button>
        </div>
      </div>

      <LibraryEntryDialog
        open={dialogOpen}
        book={{
          id: book.id,

          title: book.title,

          coverId: book.coverId,
        }}
        entry={entry}
        onClose={() => setDialogOpen(false)}
        onSuccess={(message) => {
          setSuccessMessage(message);
        }}
      />
    </main>
  );
}
