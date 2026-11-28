import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { bookRepository } from "../api/bookRepository";

import type { BookSearchParams } from "../model/types";

export function useBooksQuery(params: BookSearchParams) {
  return useQuery({
    queryKey: ["books", params],

    queryFn: ({ signal }) => bookRepository.search(params, signal),

    placeholderData: keepPreviousData,
  });
}
