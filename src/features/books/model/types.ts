export type BookSort = "relevance" | "new" | "old";

export interface BookAuthorRef {
  id: string;
  name: string;
}

export interface BookSummary {
  id: string;
  title: string;
  authors: BookAuthorRef[];
  firstPublishYear?: number;
  coverId?: number;
  editionCount: number;
  languages: string[];
}

export interface BookDetails {
  id: string;
  title: string;
  description: string;
  subjects: string[];
  coverId?: number;
  authorIds: string[];
}

export interface BookSearchParams {
  query: string;
  page: number;
  limit: number;
  sort: BookSort;
}

export interface BookSearchResult {
  items: BookSummary[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
