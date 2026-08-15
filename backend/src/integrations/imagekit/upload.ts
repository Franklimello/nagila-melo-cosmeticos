import ImageKit from "@imagekit/nodejs";

import { getImageKitClient } from "@/integrations/imagekit/client";

export interface UploadedImage {
  url: string;
  fileId: string;
  name: string;
}

const ALLOWED_FOLDERS = ["products", "categories", "brands", "banners"] as const;
export type MediaFolder = (typeof ALLOWED_FOLDERS)[number];

export async function uploadImage(
  buffer: Buffer,
  originalName: string,
  mimeType: string,
  folder: MediaFolder,
): Promise<UploadedImage> {
  const client = getImageKitClient();
  const file = await ImageKit.toFile(buffer, originalName, { type: mimeType });

  const response = await client.files.upload({
    file,
    fileName: originalName,
    folder: `/nagila-melo/${folder}`,
    useUniqueFileName: true,
  });

  return {
    url: response.url ?? "",
    fileId: response.fileId ?? "",
    name: response.name ?? originalName,
  };
}

export async function deleteImage(fileId: string): Promise<void> {
  const client = getImageKitClient();
  await client.files.delete(fileId);
}

export { ALLOWED_FOLDERS };
