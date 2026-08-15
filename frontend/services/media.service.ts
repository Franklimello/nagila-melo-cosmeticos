import { api } from "@/lib/api";

export interface UploadedImage {
  url: string;
  fileId: string;
  name: string;
}

export type MediaFolder = "products" | "categories" | "brands" | "banners";

async function upload(file: File, folder: MediaFolder): Promise<UploadedImage> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const response = await api.post<{ data: UploadedImage }>("/admin/media/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data.data;
}

async function remove(fileId: string): Promise<void> {
  await api.delete(`/admin/media/${fileId}`);
}

export const mediaService = { upload, remove };
