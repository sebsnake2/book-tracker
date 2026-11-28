import { createBrowserRouter, redirect } from "react-router";

import { App } from "./App";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,

    children: [
      {
        index: true,

        loader: () => redirect("/books"),
      },

      {
        path: "books",

        lazy: async () => {
          const module = await import("../pages/BooksPage");

          return {
            Component: module.BooksPage,
          };
        },
      },

      {
        path: "books/:workId",

        lazy: async () => {
          const module = await import("../pages/BookDetailsPage");

          return {
            Component: module.BookDetailsPage,
          };
        },
      },

      {
        path: "authors/:authorId",

        lazy: async () => {
          const module = await import("../pages/AuthorDetailsPage");

          return {
            Component: module.AuthorDetailsPage,
          };
        },
      },

      {
        path: "library",

        lazy: async () => {
          const module = await import("../pages/LibraryPage");

          return {
            Component: module.LibraryPage,
          };
        },
      },

      {
        path: "*",

        lazy: async () => {
          const module = await import("../pages/NotFoundPage");

          return {
            Component: module.NotFoundPage,
          };
        },
      },
    ],
  },
]);
