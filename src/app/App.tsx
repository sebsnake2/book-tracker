import { useEffect } from "react";

import { NavLink, Outlet } from "react-router";

import { useLibraryStore } from "../features/library/model/library.store";

export function App() {
  const libraryCount = useLibraryStore((state) => state.entries.length);

  const hydrate = useLibraryStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <NavLink to="/books" className="navbar-brand">
            Book Tracker
          </NavLink>

          <div className="d-flex gap-3 align-items-center">
            <NavLink to="/books" className="nav-link text-white">
              Books
            </NavLink>

            <NavLink to="/library" className="nav-link text-white">
              My Library{" "}
              <span className="badge text-bg-primary">{libraryCount}</span>
            </NavLink>
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
}
