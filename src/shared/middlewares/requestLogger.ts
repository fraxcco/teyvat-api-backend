import { Request, Response, NextFunction } from "express";
import logger from "../providers/logger";

export const requestLogger = (req: Request, _res: Response, next: NextFunction) => {
    const start = Date.now();

    logger.info(
        {
            requestId: req.id,
            method: req.method,
            url: req.url,
            ip: req.ip,
            userAgent: req.get("user-agent"),
        },
        "Incoming request",
    );

    _res.on("finish", () => {
        const duration = Date.now() - start;
        logger.info(
            {
                requestId: req.id,
                method: req.method,
                url: req.url,
                statusCode: _res.statusCode,
                duration,
            },
            "Request completed",
        );
    });

    next();
};
