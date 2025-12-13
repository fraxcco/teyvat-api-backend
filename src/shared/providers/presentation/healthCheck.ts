import logger from "../logger";
import mongoose from "mongoose";
import { getRedisClient } from "../cache/redis";

export interface HealthStatus {
    status: "healthy" | "unhealthy";
    timestamp: string;
    services: {
        mongodb: {
            status: "connected" | "disconnected";
            responseTime?: number;
        };
        redis: {
            status: "connected" | "disconnected" | "not_configured";
            responseTime?: number;
        };
    };
}

export const checkHealth = async (): Promise<HealthStatus> => {
    const timestamp = new Date().toISOString();
    const services: HealthStatus["services"] = {
        mongodb: { status: "disconnected" },
        redis: { status: "not_configured" },
    };

    try {
        const startMongo = Date.now();
        const mongoState = mongoose.connection.readyState;

        services.mongodb.status = mongoState === 1 ? "connected" : "disconnected";
        services.mongodb.responseTime = Date.now() - startMongo;
    } catch (error) {
        logger.error(error, "MongoDB health check failed");
        services.mongodb.status = "disconnected";
    }

    try {
        const redis = getRedisClient();
        if (redis) {
            const startRedis = Date.now();
            await redis.ping();

            services.redis.status = "connected";
            services.redis.responseTime = Date.now() - startRedis;
        }
    } catch (error) {
        logger.error(error, "Redis health check failed");
        services.redis.status = "disconnected";
    }

    const isHealthy = services.mongodb.status === "connected" && (services.redis.status === "connected" || services.redis.status === "not_configured");

    return {
        status: isHealthy ? "healthy" : "unhealthy",
        timestamp,
        services,
    };
};
