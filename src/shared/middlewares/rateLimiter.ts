import config from "../../config";
import rateLimit from "express-rate-limit";
import { ERROR_MESSAGES } from "../constants/errors";

export const generalLimiter = rateLimit({
    windowMs: config.rateLimitGeneralWindowMs,
    max: config.rateLimitGeneralMaxRequests,
    message: ERROR_MESSAGES.TOO_MANY_REQUESTS,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => config.node_env !== "production",
});

export const authLimiter = rateLimit({
    windowMs: config.rateLimitAuthWindowMs,
    max: config.rateLimitAuthMaxRequests,
    message: ERROR_MESSAGES.TOO_MANY_AUTH_ATTEMPTS,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => config.node_env !== "production",
    skipSuccessfulRequests: false,
});
