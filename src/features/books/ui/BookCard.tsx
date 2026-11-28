import { useQueryClient } from "@tanstack/react-query";

import { Link } from "react-router";

import { getBookCoverUrl } from "../api/bookRepository";

import { bookDetailsQueryOptions } from "../hooks/useBookQuery";

import type { BookSummary } from "../model/types";

interface BookCardProps {
  book: BookSummary;
}

export function BookCard({ book }: BookCardProps) {
  const queryClient = useQueryClient();

  const cover = getBookCoverUrl(book.coverId);

  function prefetch() {
    void queryClient.prefetchQuery(bookDetailsQueryOptions(book.id));
  }

  return (
    <article className="card h-100 shadow-sm">
      {cover ? (
        <img src={cover} alt={book.title} className="card-img-top book-cover" />
      ) : (
        <div className="book-cover-placeholder">No cover</div>
      )}

      <div className="card-body d-flex flex-column">
        <h2 className="h5">{book.title}</h2>

        <p className="text-secondary mb-2">
          {book.authors.map((author) => author.name).join(", ") ||
            "Unknown author"}
        </p>

        <p className="small mb-3">
          First published: {book.firstPublishYear ?? "Unknown"}
          <br />
          Editions: {book.editionCount}
        </p>

        <Link
          to={`/books/${book.id}`}
          className="btn btn-outline-primary mt-auto"
          onMouseEnter={prefetch}
          onFocus={prefetch}
        >
          View details
        </Link>
      </div>
    </article>
  );
}
