import { useState } from "react";

import { ConfirmDialog } from "../shared/ui/ConfirmDialog";
import { EmptyState } from "../shared/ui/EmptyState";
import { FeedbackAlert } from "../shared/ui/FeedbackAlert";
import { LoadingState } from "../shared/ui/LoadingState";

import { useLibraryStore } from "../features/library/model/library.store";

import type { LibraryEntry } from "../features/library/model/types";

import { LibraryBookCard } from "../features/library/ui/LibraryBookCard";

import { LibraryEntryDialog } from "../features/library/ui/LibraryEntryDialog";

interface FeedbackState {
  variant: "success" | "danger";

  message: string;
}

export function LibraryPage() {
  const entries = useLibraryStore((state) => state.entries);

  const isHydrated = useLibraryStore((state) => state.isHydrated);

  const removeEntry = useLibraryStore((state) => state.removeEntry);

  const [editingEntry, setEditingEntry] = useState<LibraryEntry | null>(null);

  const [removeTarget, setRemoveTarget] = useState<LibraryEntry | null>(null);

  const [removingId, setRemovingId] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  async function confirmRemove() {
    if (!removeTarget) {
      return;
    }

    const target = removeTarget;

    setFeedback(null);

    setRemovingId(target.bookId);

    try {
      await removeEntry(target.bookId);

      setFeedback({
        variant: "success",

        message: `"${target.title}" was removed from My Library successfully.`,
      });

      setRemoveTarget(null);
    } catch (error) {
      setFeedback({
        variant: "danger",

        message:
          error instanceof Error
            ? error.message
            : "Failed to remove the book. Please try again.",
      });
    } finally {
      setRemovingId(null);
    }
  }

  if (!isHydrated) {
    return (
      <main className="container py-5">
        <LoadingState text="Loading your library..." />
      </main>
    );
  }

  return (
    <main className="container py-5">
      <h1 className="mb-2">My Library</h1>

      <p className="text-secondary mb-4">
        Your reading list, statuses, ratings and personal notes.
      </p>

      {feedback && (
        <FeedbackAlert
          variant={feedback.variant}
          message={feedback.message}
          onClose={() => setFeedback(null)}
        />
      )}

      {entries.length === 0 ? (
        <EmptyState message="Your library is empty. Add books from the catalog." />
      ) : (
        <div className="row g-4">
          {entries.map((entry) => (
            <div key={entry.bookId} className="col-sm-6 col-lg-4 col-xl-3">
              <LibraryBookCard
                entry={entry}
                isRemoving={removingId === entry.bookId}
                onEdit={(item) => {
                  setFeedback(null);

                  setEditingEntry(item);
                }}
                onRemove={(item) => {
                  setFeedback(null);

                  setRemoveTarget(item);
                }}
              />
            </div>
          ))}
        </div>
      )}

      {editingEntry && (
        <LibraryEntryDialog
          open
          book={{
            id: editingEntry.bookId,

            title: editingEntry.title,

            coverId: editingEntry.coverId,
          }}
          entry={editingEntry}
          onClose={() => setEditingEntry(null)}
          onSuccess={(message) => {
            setFeedback({
              variant: "success",

              message,
            });
          }}
        />
      )}

      <ConfirmDialog
        open={removeTarget !== null}
        title="Remove book"
        message={
          removeTarget
            ? `Are you sure you want to remove "${removeTarget.title}" from My Library?`
            : ""
        }
        confirmLabel="Remove"
        isPending={removingId !== null}
        onCancel={() => {
          if (!removingId) {
            setRemoveTarget(null);
          }
        }}
        onConfirm={() => {
          void confirmRemove();
        }}
      />
    </main>
  );
}
