import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// Lazy load the heavy UI component
const Legends = lazy(() => import("./_LegendsPage"));

export const Route = createFileRoute("/legends")({
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background animate-pulse" />}>
      <Legends />
    </Suspense>
  ),
});
