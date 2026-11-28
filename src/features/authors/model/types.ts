export interface AuthorDetails {
  id: string;
  name: string;
  bio: string;

  birthDate?: string;
  deathDate?: string;
  photoId?: number;

  alternateNames: string[];
}

export interface AuthorWork {
  id: string;
  title: string;
  coverId?: number;
}
