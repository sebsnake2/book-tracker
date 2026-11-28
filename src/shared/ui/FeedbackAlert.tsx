interface FeedbackAlertProps {
  variant: "success" | "danger";
  message: string;
  onClose: () => void;
}

export function FeedbackAlert({
  variant,
  message,
  onClose,
}: FeedbackAlertProps) {
  return (
    <div
      className={`alert alert-${variant} alert-dismissible fade show`}
      role={variant === "danger" ? "alert" : "status"}
      aria-live="polite"
    >
      {message}

      <button
        type="button"
        className="btn-close"
        aria-label="Close notification"
        onClick={onClose}
      />
    </div>
  );
}
