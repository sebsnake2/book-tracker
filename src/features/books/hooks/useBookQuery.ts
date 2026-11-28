import { queryOptions, useQuery } from "@tanstack/react-query";

import { bookRepository } from "../api/bookRepository";

export function bookDetailsQueryOptions(workId: string) {
  return queryOptions({
    queryKey: ["book", workId],

    queryFn: ({ signal }) => bookRepository.getById(workId, signal),

    staleTime: 10 * 60 * 1000,
  });
}

export function useBookQuery(workId: string) {
  return useQuery(bookDetailsQueryOptions(workId));
}
