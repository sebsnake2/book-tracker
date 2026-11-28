import type { BookSummary } from "../model/types";

import { BookCard } from "./BookCard";

interface BookListProps {
  books: BookSummary[];
}

export function BookList({ books }: BookListProps) {
  return (
    <div className="row g-4">
      {books.map((book) => (
        <div key={book.id} className="col-sm-6 col-lg-4 col-xl-3">
          <BookCard book={book} />
        </div>
      ))}
    </div>
  );
}
