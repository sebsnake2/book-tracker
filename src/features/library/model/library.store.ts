import { create } from "zustand";

import { libraryRepository } from "../api/libraryRepository";

import type { LibraryEntry, LibraryEntryInput } from "./types";

interface LibraryState {
  entries: LibraryEntry[];

  isHydrated: boolean;
  isHydrating: boolean;

  hydrate: () => Promise<void>;

  addEntry: (entry: LibraryEntry) => Promise<void>;

  updateEntry: (bookId: string, data: LibraryEntryInput) => Promise<void>;

  removeEntry: (bookId: string) => Promise<void>;
}

export const useLibraryStore = create<LibraryState>((set, get) => ({
  entries: [],

  isHydrated: false,
  isHydrating: false,

  async hydrate() {
    if (get().isHydrated || get().isHydrating) {
      return;
    }

    set({
      isHydrating: true,
    });

    try {
      const entries = await libraryRepository.getAll();

      set({
        entries,
        isHydrated: true,
      });
    } finally {
      set({
        isHydrating: false,
      });
    }
  },

  async addEntry(entry) {
    const entries = await libraryRepository.create(entry);

    set({
      entries,
    });
  },

  async updateEntry(bookId, data) {
    const entries = await libraryRepository.update(bookId, data);

    set({
      entries,
    });
  },

  async removeEntry(bookId) {
    const entries = await libraryRepository.remove(bookId);

    set({
      entries,
    });
  },
}));
