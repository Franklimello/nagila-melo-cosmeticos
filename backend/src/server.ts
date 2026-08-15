import { createApp } from "@/app";
import { connectDatabase } from "@/config/database";
import { env } from "@/config/env";
import { logger } from "@/config/logger";

async function main() {
  await connectDatabase();

  const app = createApp();

  app.listen(env.PORT, () => {
    logger.info({ msg: "Server listening", port: env.PORT, env: env.NODE_ENV });
  });
}

main().catch((error) => {
  logger.error({ msg: "Failed to start server", error });
  process.exit(1);
});
