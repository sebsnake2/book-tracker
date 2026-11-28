import { queryOptions, useQuery } from "@tanstack/react-query";

import { authorRepository } from "../api/authorRepository";

export function authorQueryOptions(authorId: string) {
  return queryOptions({
    queryKey: ["author", authorId],

    queryFn: ({ signal }) => authorRepository.getById(authorId, signal),

    staleTime: 10 * 60 * 1000,
  });
}

export function useAuthorQuery(authorId: string) {
  return useQuery(authorQueryOptions(authorId));
}

export function useAuthorWorksQuery(authorId: string) {
  return useQuery({
    queryKey: ["author", authorId, "works"],

    queryFn: ({ signal }) => authorRepository.getWorks(authorId, signal),
  });
}
