import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// Lazy load the heavy UI component
const BiggestUpsets = lazy(() => import("./_BiggestUpsetsPage"));

export const Route = createFileRoute("/biggest-upsets")({
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background animate-pulse" />}>
      <BiggestUpsets />
    </Suspense>
  ),
});
