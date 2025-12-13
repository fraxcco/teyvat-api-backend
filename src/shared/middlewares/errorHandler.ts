import { Request, Response, NextFunction } from "express";
import { ResponseManager } from "../providers/presentation/ResponseManager";
import { ERROR_MESSAGES } from "../constants/errors";
import { AppError } from "../providers/presentation/AppError";
import logger from "../providers/logger";
import config from "../../config";

export const errorHandler = (err: Error, req: Request, res: Response, _next: NextFunction) => {
    logger.error({ err, requestId: req.id, url: req.url, method: req.method, body: req.body, ip: req.ip }, "Error occurred");

    if (err instanceof AppError) return ResponseManager.error(res, err.message, err.statusCode);
    if (err.name === "CastError") return ResponseManager.error(res, ERROR_MESSAGES.INVALID_ID_FORMAT, 400);
    if (err.name === "ValidationError") return ResponseManager.error(res, ERROR_MESSAGES.VALIDATION_ERROR, 400);
    if (err.name === "JsonWebTokenError") return ResponseManager.error(res, ERROR_MESSAGES.AUTH_INVALID_TOKEN, 401);
    if (err.name === "TokenExpiredError") return ResponseManager.error(res, ERROR_MESSAGES.AUTH_TOKEN_EXPIRED, 401);

    const message = config.node_env === "production" ? ERROR_MESSAGES.INTERNAL_ERROR : err.message || ERROR_MESSAGES.INTERNAL_ERROR;
    return ResponseManager.error(res, message, 500);
};
