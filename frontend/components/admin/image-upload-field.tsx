"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlusIcon, Loader2Icon, XIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { mediaService, type MediaFolder } from "@/services/media.service";

interface ImageUploadFieldValue {
  url: string;
  fileId?: string;
}

interface ImageUploadFieldProps {
  folder: MediaFolder;
  value: ImageUploadFieldValue | null;
  onChange: (image: ImageUploadFieldValue | null) => void;
}

function ImageUploadField({ folder, value, onChange }: ImageUploadFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    try {
      const uploaded = await mediaService.upload(file, folder);
      onChange({ url: uploaded.url, fileId: uploaded.fileId });
    } catch {
      toast.error("Não foi possível enviar a imagem. Tente novamente.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemove() {
    if (!value) return;
    const { fileId } = value;
    onChange(null);
    if (fileId) {
      mediaService.remove(fileId).catch(() => {
        // Best-effort cleanup — the reference is already gone from the form.
      });
    }
  }

  return (
    <div className="flex items-center gap-3">
      {value ? (
        <div className="relative size-20 shrink-0 overflow-hidden border border-border bg-muted">
          <Image src={value.url} alt="" fill className="object-cover" />
          <button
            type="button"
            onClick={handleRemove}
            aria-label="Remover imagem"
            className="absolute top-1 right-1 flex size-5 items-center justify-center bg-foreground/70 text-background outline-none"
          >
            <XIcon className="size-3" />
          </button>
        </div>
      ) : (
        <div className="flex size-20 shrink-0 items-center justify-center border border-dashed border-border bg-muted text-muted-foreground">
          <ImagePlusIcon className="size-6" aria-hidden="true" />
        </div>
      )}

      <div className="flex flex-col gap-1">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileChange}
          disabled={uploading}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? <Loader2Icon className="animate-spin" /> : <ImagePlusIcon />}
          {value ? "Trocar imagem" : "Enviar imagem"}
        </Button>
      </div>
    </div>
  );
}

export { ImageUploadField };
export type { ImageUploadFieldValue };
