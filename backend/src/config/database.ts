import mongoose from "mongoose";

import { env } from "@/config/env";
import { logger } from "@/config/logger";

mongoose.set("strictQuery", true);

export async function connectDatabase(): Promise<typeof mongoose> {
  try {
    const connection = await mongoose.connect(env.MONGODB_URI);

    logger.info({ msg: "MongoDB connected", host: connection.connection.host });

    return connection;
  } catch (error) {
    logger.error({ msg: "MongoDB connection failed", error });
    throw error;
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}

mongoose.connection.on("disconnected", () => {
  logger.warn({ msg: "MongoDB disconnected" });
});

mongoose.connection.on("error", (error) => {
  logger.error({ msg: "MongoDB connection error", error });
});
