import { AlertTriangle } from "lucide-react";
import { Button } from "../ui/Button";

export function ErrorState({ title = "Something went wrong", description, onRetry }) {
  return (
    <div className="rounded-lg border border-rose-100 bg-rose-50 px-6 py-8 text-center">
      <AlertTriangle className="mx-auto h-8 w-8 text-rose-600" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-bold text-rose-900">{title}</h2>
      {description ? <p className="mt-2 text-sm text-rose-700">{description}</p> : null}
      {onRetry ? (
        <Button variant="danger" className="mt-4" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
