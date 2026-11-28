import { useEffect } from "react";

interface ConfirmDialogProps {
  open: boolean;

  title: string;
  message: string;

  confirmLabel?: string;

  isPending?: boolean;

  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  isPending = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isPending) {
        onCancel();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, isPending, onCancel]);

  if (!open) {
    return null;
  }

  return (
    <>
      <div
        className="modal-backdrop fade show"
        onClick={() => {
          if (!isPending) {
            onCancel();
          }
        }}
      />

      <div
        className="modal d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        tabIndex={-1}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h2 id="confirm-dialog-title" className="modal-title h5">
                {title}
              </h2>

              <button
                type="button"
                className="btn-close"
                aria-label="Close dialog"
                disabled={isPending}
                onClick={onCancel}
              />
            </div>

            <div className="modal-body">
              <p className="mb-0">{message}</p>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary"
                disabled={isPending}
                onClick={onCancel}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-danger"
                disabled={isPending}
                onClick={onConfirm}
              >
                {isPending ? "Removing..." : confirmLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
