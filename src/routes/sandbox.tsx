import { createFileRoute } from "@tanstack/react-router";
import { Sandbox } from "@/components/dwnld/sandbox";
import { pageHead } from "@/lib/formats";
export const Route = createFileRoute("/sandbox")({
  head: () =>
    pageHead(
      "Sandbox local",
      "Escolha qualquer arquivo, inspecione com segurança e baixe uma cópia original sem upload.",
    ),
  component: () => <Sandbox full />,
});
