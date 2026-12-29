import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/formatos")({ component: () => <Outlet /> });
