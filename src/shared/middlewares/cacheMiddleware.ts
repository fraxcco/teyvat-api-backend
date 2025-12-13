import { Request, Response, NextFunction } from "express";
import { CacheService } from "../providers/cache/CacheService";
import logger from "../providers/logger";
import config from "../../config";

interface CacheOptions {
    ttl: number;
    isAuthenticated?: boolean;
    keyGenerator?: (req: Request) => string;
}

export const cacheMiddleware = (options: CacheOptions) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        if (config.node_env !== "production") {
            if (req.headers["x-cache"] === "bypass") {
                res.setHeader("X-Cache", "BYPASS-ENV");
                return next();
            }
        }

        if (req.method !== "GET") {
            return next();
        }

        let cacheKey: string;

        if (options.keyGenerator) {
            cacheKey = options.keyGenerator(req);
        } else {
            const keyParts = ["cache", req.originalUrl || req.url];

            if (options.isAuthenticated) {
                if (!req.userId) {
                    res.setHeader("X-Cache", "BYPASS-NO-AUTH");
                    return next();
                }

                keyParts.push(`user_${req.userId}`);
            }

            cacheKey = CacheService.generateKey(...keyParts);
        }

        try {
            const cachedData = await CacheService.get(cacheKey);

            if (cachedData) {
                res.setHeader("X-Cache", "HIT");
                return res.status(200).json(cachedData);
            }

            res.setHeader("X-Cache", "MISS");

            const originalJson = res.json.bind(res);

            res.json = function (data) {
                if (res.statusCode < 400) {
                    CacheService.set(cacheKey, data, options.ttl).catch((err) => {
                        logger.error({ err, cacheKey }, "Failed to cache response");
                    });
                } else {
                    logger.debug(`Not caching result due to status code: ${res.statusCode}`);
                }

                return originalJson(data);
            };

            next();
        } catch (error) {
            logger.error({ error, cacheKey }, "Error in caching middleware. Continuing without caching.");
            next();
        }
    };
};
