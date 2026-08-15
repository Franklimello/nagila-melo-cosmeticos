"use client";

import * as React from "react";
import Image from "next/image";
import { ImageOffIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ProductImageDTO } from "@/types/product";

interface ProductGalleryProps {
  images: ProductImageDTO[];
  productName: string;
}

function ProductGallery({ images, productName }: ProductGalleryProps) {
  const sorted = React.useMemo(() => [...images].sort((a, b) => a.order - b.order), [images]);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const active = sorted[activeIndex];

  if (!active) {
    return (
      <div className="flex aspect-square w-full items-center justify-center border border-border bg-muted text-muted-foreground">
        <ImageOffIcon className="size-12" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {sorted.length > 1 && (
        <div className="flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
          {sorted.map((image, index) => (
            <button
              key={image.fileId}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Ver imagem ${index + 1} de ${productName}`}
              aria-current={index === activeIndex}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden border bg-muted outline-none transition-colors sm:size-20",
                index === activeIndex
                  ? "border-primary-600"
                  : "border-border hover:border-rose-gray-300",
              )}
            >
              <Image src={image.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="relative aspect-square w-full overflow-hidden border border-border bg-muted">
        <Image
          src={active.url}
          alt={active.alt || productName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export { ProductGallery };
