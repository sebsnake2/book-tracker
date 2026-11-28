interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="alert alert-danger">
      <p className="mb-2">{message}</p>

      {onRetry && (
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={onRetry}
        >
          Try again
        </button>
      )}
    </div>
  );
}
