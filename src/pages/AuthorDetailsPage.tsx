import { Link, useParams } from "react-router";

import { getAuthorPhotoUrl } from "../features/authors/api/authorRepository";

import {
  useAuthorQuery,
  useAuthorWorksQuery,
} from "../features/authors/hooks/useAuthorQuery";

import { getBookCoverUrl } from "../features/books/api/bookRepository";

import { ErrorState } from "../shared/ui/ErrorState";
import { LoadingState } from "../shared/ui/LoadingState";

export function AuthorDetailsPage() {
  const { authorId = "" } = useParams();

  const authorQuery = useAuthorQuery(authorId);

  const worksQuery = useAuthorWorksQuery(authorId);

  if (authorQuery.isPending) {
    return (
      <main className="container py-5">
        <LoadingState text="Loading author..." />
      </main>
    );
  }

  if (authorQuery.isError) {
    return (
      <main className="container py-5">
        <ErrorState
          message={authorQuery.error.message}
          onRetry={() => {
            void authorQuery.refetch();
          }}
        />
      </main>
    );
  }

  const author = authorQuery.data;

  const photo = getAuthorPhotoUrl(author.photoId);

  return (
    <main className="container py-5">
      <Link to="/books" className="btn btn-outline-secondary btn-sm mb-4">
        ← Back to Books
      </Link>

      <div className="row g-4 mb-5">
        {photo && (
          <div className="col-md-3">
            <img
              src={photo}
              alt={author.name}
              className="img-fluid rounded shadow-sm"
            />
          </div>
        )}

        <div className="col">
          <h1>{author.name}</h1>

          {author.birthDate && (
            <p>
              <strong>Born:</strong> {author.birthDate}
            </p>
          )}

          {author.deathDate && (
            <p>
              <strong>Died:</strong> {author.deathDate}
            </p>
          )}

          <p className="text-secondary">
            {author.bio || "No biography available."}
          </p>
        </div>
      </div>

      <h2 className="h3 mb-4">Works</h2>

      {worksQuery.isPending && <LoadingState text="Loading works..." />}

      {worksQuery.isError && (
        <ErrorState
          message={worksQuery.error.message}
          onRetry={() => {
            void worksQuery.refetch();
          }}
        />
      )}

      {worksQuery.data && (
        <div className="row g-4">
          {worksQuery.data.map((work) => {
            const cover = getBookCoverUrl(work.coverId);

            return (
              <div key={work.id} className="col-sm-6 col-lg-3">
                <div className="card h-100">
                  {cover && (
                    <img
                      src={cover}
                      alt={work.title}
                      className="card-img-top book-cover"
                    />
                  )}

                  <div className="card-body d-flex flex-column">
                    <h3 className="h6">{work.title}</h3>

                    <Link
                      to={`/books/${work.id}`}
                      className="btn btn-sm btn-outline-primary mt-auto"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
