import { checkHealth } from "../../../src/shared/providers/presentation/healthCheck";
import mongoose from "mongoose";

import * as redisModule from "../../../src/shared/providers/cache/redis";

jest.mock("../../../src/shared/providers/logger", () => ({
    __esModule: true,
    default: { error: jest.fn() },
}));

describe("checkHealth", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should return healthy when MongoDB and Redis are connected", async () => {
        (mongoose.connection as any).readyState = 1;

        const ping = jest.fn().mockResolvedValue("PONG");
        jest.spyOn(redisModule, "getRedisClient").mockReturnValue({ ping } as any);

        const result = await checkHealth();

        expect(result.status).toBe("healthy");
        expect(result.services.mongodb.status).toBe("connected");
        expect(result.services.redis.status).toBe("connected");
        expect(typeof result.services.mongodb.responseTime).toBe("number");
        expect(typeof result.services.redis.responseTime).toBe("number");
        expect(result).toHaveProperty("timestamp");
    });

    it("should return unhealthy when MongoDB is disconnected", async () => {
        (mongoose.connection as any).readyState = 0;
        const ping = jest.fn().mockResolvedValue("PONG");
        jest.spyOn(redisModule, "getRedisClient").mockReturnValue({ ping } as any);

        const result = await checkHealth();

        expect(result.status).toBe("unhealthy");
        expect(result.services.mongodb.status).toBe("disconnected");
        expect(result.services.redis.status).toBe("connected");
    });

    it("should set redis status to not_configured if client is falsy", async () => {
        (mongoose.connection as any).readyState = 1;
        jest.spyOn(redisModule, "getRedisClient").mockReturnValue(null);

        const result = await checkHealth();
        expect(result.services.redis.status).toBe("not_configured");
        expect(result.status).toBe("healthy");
    });

    it("should return unhealthy if Redis is misconfigured (ping throws)", async () => {
        (mongoose.connection as any).readyState = 1;
        const ping = jest.fn().mockRejectedValue(new Error("ping error"));
        jest.spyOn(redisModule, "getRedisClient").mockReturnValue({ ping } as any);

        const result = await checkHealth();
        expect(result.services.redis.status).toBe("disconnected");
        expect(result.status).toBe("unhealthy");
    });
});
