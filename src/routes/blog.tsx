import { createFileRoute } from "@tanstack/react-router";

// Blog disabled for now — original: component: () => <Outlet />
export const Route = createFileRoute("/blog")({
  component: () => null,
});
