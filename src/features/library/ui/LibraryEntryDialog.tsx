import { useCallback, useEffect, useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { libraryEntrySchema, type LibraryEntryFormData } from "../model/schema";

import { useLibraryStore } from "../model/library.store";

import type { LibraryEntry } from "../model/types";

interface LibraryBook {
  id: string;
  title: string;
  coverId?: number;
}

interface LibraryEntryDialogProps {
  open: boolean;
  book: LibraryBook;
  entry?: LibraryEntry;

  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function LibraryEntryDialog({
  open,
  book,
  entry,
  onClose,
  onSuccess,
}: LibraryEntryDialogProps) {
  const addEntry = useLibraryStore((state) => state.addEntry);

  const updateEntry = useLibraryStore((state) => state.updateEntry);

  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LibraryEntryFormData>({
    resolver: zodResolver(libraryEntrySchema),

    defaultValues: {
      status: entry?.status ?? "want-to-read",

      rating: entry?.rating ?? 3,

      note: entry?.note ?? "",
    },
  });

  const closeDialog = useCallback(() => {
    setSubmitError(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) {
      return;
    }

    reset({
      status: entry?.status ?? "want-to-read",

      rating: entry?.rating ?? 3,

      note: entry?.note ?? "",
    });
  }, [open, entry, reset]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeDialog();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeDialog]);

  if (!open) {
    return null;
  }

  async function submit(data: LibraryEntryFormData) {
    setSubmitError(null);

    try {
      if (entry) {
        await updateEntry(book.id, data);

        onSuccess("Library entry updated successfully.");
      } else {
        await addEntry({
          bookId: book.id,

          title: book.title,

          coverId: book.coverId,

          status: data.status,

          rating: data.rating,

          note: data.note,

          addedAt: new Date().toISOString(),
        });

        onSuccess("Book added to My Library successfully.");
      }

      closeDialog();
    } catch {
      setSubmitError("Failed to save the library entry. Please try again.");
    }
  }

  const titleId = "library-entry-dialog-title";

  return (
    <>
      <div
        className="modal-backdrop fade show"
        onClick={() => {
          if (!isSubmitting) {
            closeDialog();
          }
        }}
      />

      <div
        className="modal d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h2 id={titleId} className="modal-title h5">
                {entry ? "Edit library entry" : "Add to My Library"}
              </h2>

              <button
                type="button"
                className="btn-close"
                aria-label="Close dialog"
                disabled={isSubmitting}
                onClick={closeDialog}
              />
            </div>

            <form onSubmit={handleSubmit(submit)}>
              <div className="modal-body">
                <h3 className="h6 mb-3">{book.title}</h3>

                {submitError && (
                  <div className="alert alert-danger" role="alert">
                    {submitError}
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label" htmlFor="reading-status">
                    Reading status
                  </label>

                  <select
                    id="reading-status"
                    className="form-select"
                    disabled={isSubmitting}
                    {...register("status")}
                  >
                    <option value="want-to-read">Want to read</option>

                    <option value="reading">Reading</option>

                    <option value="finished">Finished</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="rating">
                    Rating
                  </label>

                  <select
                    id="rating"
                    className="form-select"
                    disabled={isSubmitting}
                    {...register("rating", {
                      valueAsNumber: true,
                    })}
                  >
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <option key={rating} value={rating}>
                        {rating} / 5
                      </option>
                    ))}
                  </select>

                  {errors.rating && (
                    <div className="text-danger small mt-1">
                      {errors.rating.message}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="personal-note">
                    Personal note
                  </label>

                  <textarea
                    id="personal-note"
                    className={`form-control ${
                      errors.note ? "is-invalid" : ""
                    }`}
                    rows={4}
                    disabled={isSubmitting}
                    {...register("note")}
                  />

                  {errors.note && (
                    <div className="invalid-feedback">
                      {errors.note.message}
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  disabled={isSubmitting}
                  onClick={closeDialog}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
