import logger from "../logger";
import { getRedisClient } from "./redis";

export class CacheService {
    public static async get<T>(key: string): Promise<T | null> {
        const redis = getRedisClient();
        if (!redis) return null;

        try {
            const value = await redis.get(key);
            if (!value) return null;

            return JSON.parse(value) as T;
        } catch (error) {
            logger.error({ error, key }, "Cache get error");
            return null;
        }
    }

    public static async set(key: string, value: unknown, ttl?: number): Promise<void> {
        const redis = getRedisClient();
        if (!redis) return;

        try {
            const serialized = JSON.stringify(value);

            if (ttl) {
                await redis.setex(key, ttl, serialized);
            } else {
                await redis.set(key, serialized);
            }
        } catch (error) {
            logger.error({ error, key }, "Cache set error");
        }
    }

    public static async del(key: string): Promise<void> {
        const redis = getRedisClient();
        if (!redis) return;

        try {
            await redis.del(key);
        } catch (error) {
            logger.error({ error, key }, "Cache delete error");
        }
    }

    public static async clear(pattern: string): Promise<void> {
        const redis = getRedisClient();
        if (!redis) return;

        try {
            const keys = await redis.keys(pattern);

            if (keys.length > 0) {
                await redis.del(...keys);
            }
        } catch (error) {
            logger.error({ error, pattern }, "Cache clear error");
        }
    }

    public static async flushAll(): Promise<void> {
        const redis = getRedisClient();
        if (!redis) return;

        try {
            await redis.flushdb();
            logger.info("Cache flushed successfully");
        } catch (error) {
            logger.error({ error }, "Cache flush error");
        }
    }

    public static generateKey(...parts: string[]): string {
        return parts.join(":");
    }
}
