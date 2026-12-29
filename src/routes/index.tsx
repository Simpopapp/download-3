import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/dwnld/home";
import { pageHead } from "@/lib/formats";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Chega de abrir. Só baixar.",
      "Experimente o DWNLD: inspecione arquivos localmente e baixe uma cópia original. Download primeiro. O resto é extra.",
    ),
  component: Home,
});
