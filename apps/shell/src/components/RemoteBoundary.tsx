import { Suspense, type ReactNode } from "react";
import { ErrorBoundary } from "./ErrorBoundary";

interface RemoteBoundaryProps {
  children: ReactNode;
  loadingLabel: string;
  remoteName: string;
  startCommand: string;
}

export function RemoteBoundary({ children, loadingLabel, remoteName, startCommand }: RemoteBoundaryProps) {
  return (
    <ErrorBoundary
      fallback={
        <div className="remote-status" role="alert">
          <p>
            <strong>{remoteName}</strong> remote failed to load.
          </p>
          <p>
            Run <code>{startCommand}</code> and refresh this page.
          </p>
        </div>
      }
    >
      <Suspense
        fallback={
          <div className="remote-status" aria-live="polite">
            {loadingLabel}
          </div>
        }
      >
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}
