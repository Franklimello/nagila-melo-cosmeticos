import ImageKit from "@imagekit/nodejs";

import { env } from "@/config/env";

let client: ImageKit | null = null;

// ImageKit is the storage/CDN provider for product, banner and category images
// (docs/TECH-STACK.md §7). Only URLs/file metadata are persisted in MongoDB.
export function getImageKitClient(): ImageKit {
  if (client) {
    return client;
  }

  if (!env.IMAGEKIT_PRIVATE_KEY) {
    throw new Error("ImageKit is not configured. Set IMAGEKIT_PRIVATE_KEY.");
  }

  client = new ImageKit({
    privateKey: env.IMAGEKIT_PRIVATE_KEY,
  });

  return client;
}
