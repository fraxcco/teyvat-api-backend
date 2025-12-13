import Redis from "ioredis";
import logger from "../logger";
import config from "../../../config";

let redisClient: Redis | null = null;

export const getRedisClient = (): Redis | null => {
    if (!config.redisURL) {
        logger.warn("Redis URL not configured, caching and rate limiting will use in-memory store");
        return null;
    }

    if (!redisClient) {
        try {
            redisClient = new Redis(config.redisURL, {
                maxRetriesPerRequest: 3,
                retryStrategy: (times) => {
                    const delay = Math.min(times * 50, 2000);
                    return delay;
                },
            });

            redisClient.on("connect", () => {
                logger.info("Redis connected successfully");
            });

            redisClient.on("error", (err) => {
                logger.error(err, "Redis connection error");
            });

            redisClient.on("close", () => {
                logger.warn("Redis connection closed");
            });
        } catch (error) {
            logger.error(error, "Failed to initialize Redis client");
            return null;
        }
    }

    return redisClient;
};

export const closeRedis = async (): Promise<void> => {
    if (redisClient) {
        await redisClient.quit();
        logger.info("Redis connection closed");
    }
};
