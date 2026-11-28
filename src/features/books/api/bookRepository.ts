import { httpClient } from "../../../shared/api/httpClient";

import type {
  BookDetails,
  BookSearchParams,
  BookSearchResult,
  BookSummary,
} from "../model/types";

interface SearchDoc {
  key: string;
  title: string;

  author_name?: string[];
  author_key?: string[];

  first_publish_year?: number;
  cover_i?: number;
  edition_count?: number;
  language?: string[];
}

interface SearchResponse {
  numFound: number;
  start: number;
  docs: SearchDoc[];
}

interface WorkResponse {
  key: string;
  title: string;

  description?:
    | string
    | {
        value?: string;
      };

  subjects?: string[];
  covers?: number[];

  authors?: Array<{
    author?: {
      key?: string;
    };
  }>;
}

function normalizeId(key: string) {
  return key.replace("/works/", "").replace("/authors/", "");
}

function mapBook(doc: SearchDoc): BookSummary {
  const authorNames = doc.author_name ?? [];

  const authorKeys = doc.author_key ?? [];

  return {
    id: normalizeId(doc.key),

    title: doc.title,

    authors: authorNames.map((name, index) => ({
      name,
      id: authorKeys[index] ?? "",
    })),

    firstPublishYear: doc.first_publish_year,

    coverId: doc.cover_i,

    editionCount: doc.edition_count ?? 0,

    languages: doc.language ?? [],
  };
}

function mapDescription(description: WorkResponse["description"] | undefined) {
  if (typeof description === "string") {
    return description;
  }

  return description?.value ?? "";
}

export const bookRepository = {
  async search(
    params: BookSearchParams,
    signal?: AbortSignal,
  ): Promise<BookSearchResult> {
    const query = params.query.trim() || "subject:fiction";

    const response = await httpClient.get<SearchResponse>("/search.json", {
      signal,

      params: {
        q: query,

        page: params.page,

        limit: params.limit,

        sort: params.sort === "relevance" ? undefined : params.sort,

        fields:
          "key,title,author_name,author_key,first_publish_year,cover_i,edition_count,language",
      },
    });

    return {
      items: response.data.docs.map(mapBook),

      total: response.data.numFound,

      page: params.page,

      limit: params.limit,

      totalPages: Math.max(1, Math.ceil(response.data.numFound / params.limit)),
    };
  },

  async getById(workId: string, signal?: AbortSignal): Promise<BookDetails> {
    const id = normalizeId(workId);

    const response = await httpClient.get<WorkResponse>(`/works/${id}.json`, {
      signal,
    });

    return {
      id,

      title: response.data.title,

      description: mapDescription(response.data.description),

      subjects: response.data.subjects ?? [],

      coverId: response.data.covers?.[0],

      authorIds:
        response.data.authors
          ?.map((item) => item.author?.key)
          .filter((key): key is string => Boolean(key))
          .map(normalizeId) ?? [],
    };
  },
};

export function getBookCoverUrl(coverId?: number, size: "S" | "M" | "L" = "M") {
  if (!coverId) {
    return null;
  }

  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}
