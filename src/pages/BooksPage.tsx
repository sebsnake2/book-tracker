import { useSearchParams } from "react-router";

import { BookList } from "../features/books/ui/BookList";
import { BookSearchForm } from "../features/books/ui/BookSearchForm";

import { useBooksQuery } from "../features/books/hooks/useBooksQuery";

import type { BookSort } from "../features/books/model/types";

import { EmptyState } from "../shared/ui/EmptyState";
import { ErrorState } from "../shared/ui/ErrorState";
import { LoadingState } from "../shared/ui/LoadingState";
import { Pagination } from "../shared/ui/Pagination";

const PAGE_SIZE = 12;

export function BooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";

  const rawPage = Number(searchParams.get("page") ?? "1");

  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  const rawSort = searchParams.get("sort");

  const sort: BookSort =
    rawSort === "new" || rawSort === "old" ? rawSort : "relevance";

  const booksQuery = useBooksQuery({
    query,
    page,
    limit: PAGE_SIZE,
    sort,
  });

  function setPage(nextPage: number) {
    const params = new URLSearchParams(searchParams);

    params.set("page", String(nextPage));

    setSearchParams(params);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <main className="container py-5">
      <div className="mb-4">
        <h1>Book Tracker</h1>

        <p className="text-secondary">
          Search Open Library and build your own reading library.
        </p>
      </div>

      <BookSearchForm
        query={query}
        sort={sort}
        onSubmit={(data) => {
          const params = new URLSearchParams();

          if (data.query.trim()) {
            params.set("q", data.query.trim());
          }

          if (data.sort !== "relevance") {
            params.set("sort", data.sort);
          }

          params.set("page", "1");

          setSearchParams(params);
        }}
      />

      {booksQuery.isPending && <LoadingState text="Loading books..." />}

      {booksQuery.isError && (
        <ErrorState
          message={booksQuery.error.message}
          onRetry={() => {
            void booksQuery.refetch();
          }}
        />
      )}

      {booksQuery.data && booksQuery.data.items.length === 0 && (
        <EmptyState message="No books found." />
      )}

      {booksQuery.data && booksQuery.data.items.length > 0 && (
        <>
          <div className="mb-3 text-secondary">
            Found {booksQuery.data.total.toLocaleString()} books
          </div>

          <BookList books={booksQuery.data.items} />

          <Pagination
            page={page}
            totalPages={booksQuery.data.totalPages}
            disabled={booksQuery.isFetching}
            onChange={setPage}
          />
        </>
      )}
    </main>
  );
}
