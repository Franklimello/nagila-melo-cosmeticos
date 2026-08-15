import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/ui/typography";

// Placeholder landing page. The real Home (docs/PROJECT-BRIEF.md §5.1 — banner,
// categorias, mais vendidos, promoções...) is built in Fase 4 do ROADMAP.md.
export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <Heading as="h1" size="display">
        Nagila Melo
      </Heading>
      <Text size="body-lg" muted className="max-w-md">
        A loja está em construção. O design system do projeto já está disponível para
        consulta.
      </Text>
      <Button nativeButton={false} render={<Link href="/style-guide" />}>
        Ver style guide
      </Button>
    </div>
  );
}
