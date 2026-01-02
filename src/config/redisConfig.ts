import Redis from "ioredis";
import config from "./envConfig";

export const queueConnection = {
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
};

const redisConnection = new Redis({ ...queueConnection, keyPrefix: config.REDIS_NAME });

redisConnection.on("connect", () => console.log("✅ Redis connected"));
redisConnection.on("error", (err) => console.error("❌ Redis error:", err));

export default redisConnection;
