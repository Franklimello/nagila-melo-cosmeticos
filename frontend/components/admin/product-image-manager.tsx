"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlusIcon, Loader2Icon, XIcon } from "lucide-react";
import { toast } from "sonner";

import { mediaService } from "@/services/media.service";

interface ProductImageFormValue {
  fileId: string;
  url: string;
  alt?: string;
}

interface ProductImageManagerProps {
  images: ProductImageFormValue[];
  onChange: (images: ProductImageFormValue[]) => void;
}

// Order is implicit in array position — the form submits `order: index` for
// each image (see product-form.tsx), so the left-to-right order here is what
// customers see in the storefront gallery.
function ProductImageManager({ images, onChange }: ProductImageManagerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    // `event.target.files` is a live FileList tied to the input's current
    // state — resetting `.value` below clears it too, so the files must be
    // materialized into a real array first or the upload silently no-ops.
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    setUploading(true);
    try {
      const uploaded = await Promise.all(files.map((file) => mediaService.upload(file, "products")));
      onChange([...images, ...uploaded.map((image) => ({ fileId: image.fileId, url: image.url }))]);
    } catch {
      toast.error("Não foi possível enviar uma ou mais imagens. Tente novamente.");
    } finally {
      setUploading(false);
    }
  }

  function removeImage(index: number) {
    const image = images[index];
    onChange(images.filter((_, i) => i !== index));
    mediaService.remove(image.fileId).catch(() => {
      // Best-effort cleanup — the reference is already gone from the form.
    });
  }

  function moveImage(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        {images.map((image, index) => (
          <div
            key={image.fileId}
            className="relative size-24 shrink-0 overflow-hidden border border-border bg-muted"
          >
            <Image src={image.url} alt="" fill sizes="96px" className="object-cover" />
            <button
              type="button"
              onClick={() => removeImage(index)}
              aria-label="Remover imagem"
              className="absolute top-1 right-1 flex size-5 items-center justify-center bg-foreground/70 text-background outline-none"
            >
              <XIcon className="size-3" />
            </button>
            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-foreground/70 py-0.5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveImage(index, -1)}
                  aria-label="Mover imagem para a esquerda"
                  className="text-background outline-none disabled:opacity-30"
                >
                  ‹
                </button>
                <button
                  type="button"
                  disabled={index === images.length - 1}
                  onClick={() => moveImage(index, 1)}
                  aria-label="Mover imagem para a direita"
                  className="text-background outline-none disabled:opacity-30"
                >
                  ›
                </button>
              </div>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex size-24 shrink-0 flex-col items-center justify-center gap-1 border border-dashed border-border text-muted-foreground outline-none transition-colors hover:bg-muted disabled:opacity-50"
        >
          {uploading ? (
            <Loader2Icon className="size-5 animate-spin" />
          ) : (
            <ImagePlusIcon className="size-5" />
          )}
          <span className="text-caption">Adicionar</span>
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={handleFileChange}
      />
    </div>
  );
}

export { ProductImageManager };
export type { ProductImageFormValue };
