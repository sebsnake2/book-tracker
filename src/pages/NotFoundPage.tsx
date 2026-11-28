import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <main className="container py-5 text-center">
      <h1 className="display-1">404</h1>

      <p className="lead">Page not found.</p>

      <Link to="/books" className="btn btn-primary">
        Back to Books
      </Link>
    </main>
  );
}
