import { createStore, get, set } from "idb-keyval";

import type { LibraryEntry, LibraryEntryInput } from "../model/types";

const database = createStore("book-tracker-db", "library");

const LIBRARY_KEY = "library-entries";

async function readEntries(): Promise<LibraryEntry[]> {
  const entries = await get<LibraryEntry[]>(LIBRARY_KEY, database);

  if (!Array.isArray(entries)) {
    return [];
  }

  return entries;
}

async function writeEntries(entries: LibraryEntry[]): Promise<void> {
  await set(LIBRARY_KEY, entries, database);
}

export const libraryRepository = {
  async getAll(): Promise<LibraryEntry[]> {
    return readEntries();
  },

  async create(entry: LibraryEntry): Promise<LibraryEntry[]> {
    const current = await readEntries();

    const next = [
      entry,
      ...current.filter((item) => item.bookId !== entry.bookId),
    ];

    await writeEntries(next);

    return next;
  },

  async update(
    bookId: string,
    data: LibraryEntryInput,
  ): Promise<LibraryEntry[]> {
    const current = await readEntries();

    const exists = current.some((entry) => entry.bookId === bookId);

    if (!exists) {
      throw new Error("Library entry was not found.");
    }

    const next = current.map((entry) =>
      entry.bookId === bookId
        ? {
            ...entry,
            ...data,
          }
        : entry,
    );

    await writeEntries(next);

    return next;
  },

  async remove(bookId: string): Promise<LibraryEntry[]> {
    const current = await readEntries();

    const next = current.filter((entry) => entry.bookId !== bookId);

    await writeEntries(next);

    return next;
  },
};
