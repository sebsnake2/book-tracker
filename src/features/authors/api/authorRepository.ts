import { httpClient } from "../../../shared/api/httpClient";

import type { AuthorDetails, AuthorWork } from "../model/types";

interface AuthorResponse {
  key: string;
  name: string;

  bio?:
    | string
    | {
        value?: string;
      };

  birth_date?: string;
  death_date?: string;

  photos?: number[];

  alternate_names?: string[];
}

interface AuthorWorksResponse {
  entries: Array<{
    key: string;
    title: string;
    covers?: number[];
  }>;
}

function normalizeId(key: string) {
  return key.replace("/authors/", "").replace("/works/", "");
}

function getBio(bio: AuthorResponse["bio"]) {
  if (typeof bio === "string") {
    return bio;
  }

  return bio?.value ?? "";
}

export const authorRepository = {
  async getById(
    authorId: string,
    signal?: AbortSignal,
  ): Promise<AuthorDetails> {
    const id = normalizeId(authorId);

    const response = await httpClient.get<AuthorResponse>(
      `/authors/${id}.json`,
      {
        signal,
      },
    );

    return {
      id,

      name: response.data.name,

      bio: getBio(response.data.bio),

      birthDate: response.data.birth_date,

      deathDate: response.data.death_date,

      photoId: response.data.photos?.[0],

      alternateNames: response.data.alternate_names ?? [],
    };
  },

  async getWorks(
    authorId: string,
    signal?: AbortSignal,
  ): Promise<AuthorWork[]> {
    const id = normalizeId(authorId);

    const response = await httpClient.get<AuthorWorksResponse>(
      `/authors/${id}/works.json`,
      {
        signal,

        params: {
          limit: 8,
        },
      },
    );

    return response.data.entries.map((work) => ({
      id: normalizeId(work.key),

      title: work.title,

      coverId: work.covers?.[0],
    }));
  },
};

export function getAuthorPhotoUrl(photoId?: number) {
  if (!photoId) {
    return null;
  }

  return `https://covers.openlibrary.org/a/id/${photoId}-M.jpg`;
}
