import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// Lazy load the heavy UI component
const GreatestFinals = lazy(() => import("./_GreatestFinalsPage"));

export const Route = createFileRoute("/greatest-finals")({
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background animate-pulse" />}>
      <GreatestFinals />
    </Suspense>
  ),
});
