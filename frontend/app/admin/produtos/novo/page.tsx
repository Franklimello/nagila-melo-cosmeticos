import { ProductForm } from "@/app/admin/produtos/_components/product-form";
import { Heading } from "@/components/ui/typography";

export default function NewProductPage() {
  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1" size="h2">
        Novo produto
      </Heading>
      <ProductForm />
    </div>
  );
}
