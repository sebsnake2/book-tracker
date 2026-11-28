export type ReadingStatus = "want-to-read" | "reading" | "finished";

export interface LibraryEntry {
  bookId: string;
  title: string;
  coverId?: number;

  status: ReadingStatus;
  rating: number;
  note: string;

  addedAt: string;
}

export interface LibraryEntryInput {
  status: ReadingStatus;
  rating: number;
  note: string;
}
