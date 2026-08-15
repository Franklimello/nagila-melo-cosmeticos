import { MongoMemoryReplSet } from "mongodb-memory-server";

// Starts a single shared MongoDB replica set for the whole test run. Test
// files must not create their own MongoMemoryServer/MongoMemoryReplSet —
// concurrent instances race on the same binary cache lock file. Individual
// files connect via tests/helpers/memory-db.ts, each using its own database
// name (passed to connectMemoryDb) on this shared server so parallel test
// files never see each other's data.
export default async function globalSetup() {
  const replSet = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
  process.env.MONGODB_MEMORY_URI = replSet.getUri();

  return async () => {
    await replSet.stop();
  };
}
