import mongoose from "mongoose";

// Connects to the single shared replica set started once in tests/global-setup.ts.
// Do not create a MongoMemoryServer/MongoMemoryReplSet here — concurrent test
// files creating their own instance race on the same binary cache lock file.
// Each caller must pass a distinct dbName so parallel test files stay isolated
// on the shared server.
export async function connectMemoryDb(dbName: string): Promise<void> {
  const uri = process.env.MONGODB_MEMORY_URI;

  if (!uri) {
    throw new Error("MONGODB_MEMORY_URI is not set. Is tests/global-setup.ts configured in vitest.config.mts?");
  }

  await mongoose.connect(uri, { dbName });
}

export async function disconnectMemoryDb(): Promise<void> {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
}

export async function clearMemoryDb(): Promise<void> {
  const collections = mongoose.connection.collections;
  await Promise.all(Object.values(collections).map((collection) => collection.deleteMany({})));
}
