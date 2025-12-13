import { CacheService } from "../../../src/shared/providers/cache/CacheService";

jest.mock("../../../src/shared/providers/cache/redis", () => ({
    getRedisClient: jest.fn(),
}));

const mockRedis = () => ({
    get: jest.fn(),
    set: jest.fn(),
    setex: jest.fn(),
    del: jest.fn(),
    keys: jest.fn(),
    flushdb: jest.fn(),
    ping: jest.fn(),
});

const { getRedisClient } = require("../../../src/shared/providers/cache/redis");

beforeEach(() => {
    jest.clearAllMocks();
});

describe("CacheService", () => {
    it("get returns parsed value", async () => {
        const redis = mockRedis();
        redis.get.mockResolvedValue(JSON.stringify({ a: 123 }));
        getRedisClient.mockReturnValue(redis);
        const result = await CacheService.get("key");
        expect(result).toEqual({ a: 123 });
    });
    it("get returns null on error", async () => {
        getRedisClient.mockReturnValue(null);
        const result = await CacheService.get("key");
        expect(result).toBeNull();
    });
    it("set calls setex if ttl provided", async () => {
        const redis = mockRedis();
        getRedisClient.mockReturnValue(redis);
        await CacheService.set("key", { foo: "bar" }, 50);
        expect(redis.setex).toHaveBeenCalledWith("key", 50, JSON.stringify({ foo: "bar" }));
    });
    it("set calls set if no ttl", async () => {
        const redis = mockRedis();
        getRedisClient.mockReturnValue(redis);
        await CacheService.set("key", { foo: "bar" });
        expect(redis.set).toHaveBeenCalledWith("key", JSON.stringify({ foo: "bar" }));
    });
    it("del works", async () => {
        const redis = mockRedis();
        getRedisClient.mockReturnValue(redis);
        await CacheService.del("delkey");
        expect(redis.del).toHaveBeenCalledWith("delkey");
    });
    it("clear removes keys", async () => {
        const redis = mockRedis();
        redis.keys.mockResolvedValue(["a", "b"]);
        getRedisClient.mockReturnValue(redis);
        await CacheService.clear("some*");
        expect(redis.del).toHaveBeenCalledWith("a", "b");
    });
    it("flushAll calls flushdb", async () => {
        const redis = mockRedis();
        getRedisClient.mockReturnValue(redis);
        await CacheService.flushAll();
        expect(redis.flushdb).toHaveBeenCalled();
    });
    it("generateKey joins parts", () => {
        expect(CacheService.generateKey("foo", "bar", "baz")).toBe("foo:bar:baz");
    });
});
